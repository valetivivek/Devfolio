import Icons from '../assets/icons/Icons';
import SocialLinks from './SocialLinks';
import { siteConfig } from '../config/siteConfig';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-(--color-secondary) border-t border-(--color-border)">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center gap-6">
                    {/* Logo */}
                    <a
                        href="#"
                        className="text-xl font-bold text-(--color-text-heading) hover:text-(--color-accent) transition-colors"
                    >
                        &lt;{siteConfig.name} /&gt;
                    </a>

                    {/* Social links */}
                    <SocialLinks size={20} />

                    {/* Copyright */}
                    <p className="text-sm text-(--color-text-body) text-center">
                        © {currentYear} {siteConfig.name}. Built with React & Tailwind CSS.
                    </p>

                    {/* Back to top */}
                    <button
                        onClick={scrollToTop}
                        className="p-2 rounded-full bg-(--color-card) border border-(--color-border) text-(--color-text-body) hover:text-(--color-accent) hover:border-(--color-accent) transition-all duration-200 hover:-translate-y-1"
                        aria-label="Back to top"
                    >
                        <Icons.arrowUp size={18} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
