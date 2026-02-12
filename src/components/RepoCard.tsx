import { memo } from 'react';
import { motion } from 'framer-motion';
import Icons from '../assets/icons/Icons';
import { formatDate, languageColors } from '../utils/helpers';
import type { GitHubRepo } from '../hooks/useGithubRepos';

interface RepoCardProps {
    repo: GitHubRepo;
    index: number;
}

const RepoCard = memo(function RepoCard({ repo, index }: RepoCardProps) {
    const langColor = repo.language ? languageColors[repo.language] || '#6B7280' : '#6B7280';

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="group flex flex-col h-full p-5 sm:p-6 rounded-xl bg-(--color-card) border border-(--color-border) transition-all duration-200 hover:border-(--color-accent) hover:shadow-lg hover:-translate-y-1"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 text-(--color-accent)">
                    <Icons.code size={18} />
                    <h3 className="font-semibold text-(--color-text-heading) text-base truncate max-w-[200px]">
                        {repo.name}
                    </h3>
                </div>
            </div>

            {/* Description */}
            <p className="text-sm text-(--color-text-body) mb-4 flex-grow line-clamp-3 leading-relaxed">
                {repo.description || 'No description provided.'}
            </p>

            {/* Language + Stats */}
            <div className="flex items-center flex-wrap gap-3 mb-4 text-xs text-(--color-text-body)">
                {repo.language && (
                    <span className="flex items-center gap-1.5">
                        <span
                            className="w-3 h-3 rounded-full inline-block"
                            style={{ backgroundColor: langColor }}
                            aria-hidden="true"
                        />
                        {repo.language}
                    </span>
                )}
                <span className="flex items-center gap-1">
                    <Icons.star size={14} className="text-amber-500" />
                    {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                    <Icons.fork size={14} />
                    {repo.forks_count}
                </span>
                <span className="hidden sm:inline">Updated {formatDate(repo.updated_at)}</span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-3 mt-auto pt-3 border-t border-(--color-border)">
                <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-accent) hover:text-(--color-accent-hover) transition-colors"
                    aria-label={`View source code for ${repo.name}`}
                >
                    <Icons.github size={16} />
                    Source
                </a>
                {repo.homepage && repo.homepage.trim() !== '' && (
                    <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-accent) hover:text-(--color-accent-hover) transition-colors"
                        aria-label={`View live demo for ${repo.name}`}
                    >
                        <Icons.externalLink size={16} />
                        Live Demo
                    </a>
                )}
            </div>
        </motion.article>
    );
});

export default RepoCard;
