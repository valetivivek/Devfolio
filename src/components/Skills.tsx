import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import Icons from '../assets/icons/Icons';
import { siteConfig } from '../config/siteConfig';

export default function Skills() {
    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <ScrollReveal>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-(--color-text-heading) mb-4">
                            Skills & Technologies
                        </h2>
                        <div className="w-16 h-1 bg-(--color-accent) mx-auto rounded-full" />
                        <p className="mt-4 text-(--color-text-body) max-w-2xl mx-auto">
                            Technologies I've been working with recently
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {siteConfig.skills.map((skill, index) => {
                        const Icon = Icons[skill.icon];
                        return (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group p-4 sm:p-6 rounded-xl bg-(--color-card) border border-(--color-border) text-center transition-all duration-200 hover:border-(--color-accent) hover:shadow-lg hover:-translate-y-1 cursor-default"
                            >
                                <div className="flex justify-center mb-3 text-(--color-text-body) group-hover:text-(--color-accent) transition-colors duration-200">
                                    {Icon && <Icon size={32} />}
                                </div>
                                <p className="text-sm font-medium text-(--color-text-heading)">
                                    {skill.name}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
