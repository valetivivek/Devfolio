import Icons from '../assets/icons/Icons';
import { siteConfig } from '../config/siteConfig';

interface SocialLinksProps {
    size?: number;
    className?: string;
}

export default function SocialLinks({ size = 22, className = '' }: SocialLinksProps) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {siteConfig.socials.map((social) => {
                const Icon = Icons[social.icon];
                return (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-(--color-text-body) hover:text-(--color-accent) transition-all duration-200 hover:scale-110"
                        aria-label={social.name}
                    >
                        {Icon && <Icon size={size} />}
                    </a>
                );
            })}
        </div>
    );
}
