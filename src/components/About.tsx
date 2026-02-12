import ScrollReveal from './ScrollReveal';
import { siteConfig } from '../config/siteConfig';
import Icons from '../assets/icons/Icons';

interface AboutProps {
    totalRepos: number;
    totalStars: number;
}

export default function About({ totalRepos, totalStars }: AboutProps) {
    const stats = [
        { label: 'Repositories', value: totalRepos, icon: 'code' },
        { label: 'Stars Earned', value: totalStars, icon: 'star' },
    ];

    return (
        <section
            id="about"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-(--color-secondary)"
        >
            <div className="max-w-6xl mx-auto">
                <ScrollReveal>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-(--color-text-heading) mb-4">
                            About Me
                        </h2>
                        <div className="w-16 h-1 bg-(--color-accent) mx-auto rounded-full" />
                    </div>
                </ScrollReveal>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <ScrollReveal direction="left">
                        <div className="space-y-4">
                            <p className="text-(--color-text-body) text-base sm:text-lg leading-relaxed">
                                {siteConfig.bio}
                            </p>
                            <p className="text-(--color-text-body) text-base sm:text-lg leading-relaxed">
                                I enjoy turning complex problems into simple, elegant solutions.
                                When I&apos;m not coding, you can find me exploring new technologies
                                and contributing to open source.
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right">
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat) => {
                                const Icon = Icons[stat.icon];
                                return (
                                    <div
                                        key={stat.label}
                                        className="p-6 rounded-xl bg-(--color-card) border border-(--color-border) text-center transition-all duration-200 hover:border-(--color-accent) hover:shadow-lg"
                                    >
                                        <div className="flex justify-center mb-3 text-(--color-accent)">
                                            {Icon && <Icon size={28} />}
                                        </div>
                                        <div className="text-2xl sm:text-3xl font-bold text-(--color-text-heading) mb-1">
                                            {stat.value}
                                        </div>
                                        <p className="text-sm text-(--color-text-body)">{stat.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
