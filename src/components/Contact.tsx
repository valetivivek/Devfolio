import { useState, type FormEvent } from 'react';
import ScrollReveal from './ScrollReveal';
import Icons from '../assets/icons/Icons';
import { siteConfig } from '../config/siteConfig';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('submitting');

        try {
            const response = await fetch(
                `https://formspree.io/f/${siteConfig.formspreeId}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                }
            );

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        } catch {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
    };

    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <ScrollReveal>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-(--color-text-heading) mb-4">
                            Get In Touch
                        </h2>
                        <div className="w-16 h-1 bg-(--color-accent) mx-auto rounded-full" />
                        <p className="mt-4 text-(--color-text-body)">
                            Have a question or want to work together? Drop me a message!
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5 p-6 sm:p-8 rounded-xl bg-(--color-card) border border-(--color-border)"
                        noValidate
                    >
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="contact-name"
                                className="block text-sm font-medium text-(--color-text-heading) mb-1.5"
                            >
                                Name
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-lg bg-(--color-primary) border text-(--color-text-heading) placeholder:text-(--color-text-body)/50 focus:outline-none transition-colors text-sm ${errors.name ? 'border-red-500' : 'border-(--color-border) focus:border-(--color-accent)'
                                    }`}
                                placeholder="Your name"
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? 'name-error' : undefined}
                            />
                            {errors.name && (
                                <p id="name-error" className="text-red-500 text-xs mt-1" role="alert">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="contact-email"
                                className="block text-sm font-medium text-(--color-text-heading) mb-1.5"
                            >
                                Email
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-lg bg-(--color-primary) border text-(--color-text-heading) placeholder:text-(--color-text-body)/50 focus:outline-none transition-colors text-sm ${errors.email ? 'border-red-500' : 'border-(--color-border) focus:border-(--color-accent)'
                                    }`}
                                placeholder="your@email.com"
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                            />
                            {errors.email && (
                                <p id="email-error" className="text-red-500 text-xs mt-1" role="alert">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="contact-message"
                                className="block text-sm font-medium text-(--color-text-heading) mb-1.5"
                            >
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                rows={5}
                                value={formData.message}
                                onChange={(e) => handleChange('message', e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-lg bg-(--color-primary) border text-(--color-text-heading) placeholder:text-(--color-text-body)/50 focus:outline-none transition-colors text-sm resize-y min-h-[120px] ${errors.message ? 'border-red-500' : 'border-(--color-border) focus:border-(--color-accent)'
                                    }`}
                                placeholder="Your message..."
                                aria-invalid={!!errors.message}
                                aria-describedby={errors.message ? 'message-error' : undefined}
                            />
                            {errors.message && (
                                <p id="message-error" className="text-red-500 text-xs mt-1" role="alert">
                                    {errors.message}
                                </p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-(--color-accent) text-white font-medium hover:bg-(--color-accent-hover) transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-(--color-accent)/25"
                        >
                            {status === 'submitting' ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Icons.send size={16} />
                                    Send Message
                                </>
                            )}
                        </button>

                        {/* Success/Error feedback */}
                        {status === 'success' && (
                            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800" role="alert">
                                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
                                    ✓ Message sent successfully! I&apos;ll get back to you soon.
                                </p>
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="p-4 rounded-lg bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800" role="alert">
                                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Failed to send message. Please try again or email me directly.
                                </p>
                            </div>
                        )}
                    </form>
                </ScrollReveal>
            </div>
        </section>
    );
}
