import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import SocialLinks from './SocialLinks';

export default function Hero() {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
        >
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <p className="text-(--color-accent) font-semibold text-sm sm:text-base tracking-wide mb-4">
                        Hello, I&apos;m
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-(--color-text-heading) mb-4 leading-tight">
                        {siteConfig.name}
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-(--color-accent) font-medium mb-6">
                        {siteConfig.title}
                    </p>
                </motion.div>

                <motion.p
                    className="text-(--color-text-body) text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {siteConfig.bio}
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-(--color-accent) text-white font-medium hover:bg-(--color-accent-hover) transition-all duration-200 hover:scale-105 shadow-lg shadow-(--color-accent)/25"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-(--color-accent) text-(--color-accent) font-medium hover:bg-(--color-accent) hover:text-white transition-all duration-200 hover:scale-105"
                    >
                        Contact Me
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex justify-center"
                >
                    <SocialLinks size={24} />
                </motion.div>
            </div>
        </section>
    );
}
