import { useState, useMemo } from 'react';
import ScrollReveal from './ScrollReveal';
import RepoCard from './RepoCard';
import ProjectFilters from './ProjectFilters';
import { filterRepos, getUniqueLanguages } from '../utils/helpers';
import { siteConfig, type FilterType } from '../config/siteConfig';
import type { GitHubRepo } from '../hooks/useGithubRepos';

interface ProjectsProps {
    repos: GitHubRepo[];
    loading: boolean;
    error: string | null;
    rateLimited: boolean;
}

export default function Projects({ repos, loading, error, rateLimited }: ProjectsProps) {
    const [selectedLanguage, setSelectedLanguage] = useState('all');
    const [selectedType, setSelectedType] = useState<FilterType>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(siteConfig.projectsPerPage);

    const languages = useMemo(() => getUniqueLanguages(repos), [repos]);

    const filteredRepos = useMemo(
        () => filterRepos(repos, { language: selectedLanguage, type: selectedType, search: searchQuery }),
        [repos, selectedLanguage, selectedType, searchQuery]
    );

    const visibleRepos = useMemo(
        () => filteredRepos.slice(0, visibleCount),
        [filteredRepos, visibleCount]
    );

    const hasMore = visibleCount < filteredRepos.length;

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + siteConfig.projectsPerPage);
    };

    // Reset visible count when filters change
    const handleTypeChange = (type: FilterType) => {
        setSelectedType(type);
        setVisibleCount(siteConfig.projectsPerPage);
    };

    const handleLanguageChange = (lang: string) => {
        setSelectedLanguage(lang);
        setVisibleCount(siteConfig.projectsPerPage);
    };

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        setVisibleCount(siteConfig.projectsPerPage);
    };

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-(--color-secondary)">
            <div className="max-w-6xl mx-auto">
                <ScrollReveal>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-(--color-text-heading) mb-4">
                            Projects
                        </h2>
                        <div className="w-16 h-1 bg-(--color-accent) mx-auto rounded-full" />
                        <p className="mt-4 text-(--color-text-body) max-w-2xl mx-auto">
                            Here are some of my recent projects from GitHub
                        </p>
                    </div>
                </ScrollReveal>

                {/* Loading state */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-10 h-10 border-4 border-(--color-border) border-t-(--color-accent) rounded-full animate-spin mb-4" />
                        <p className="text-(--color-text-body)">Loading projects...</p>
                    </div>
                )}

                {/* Error state */}
                {error && (
                    <div className="text-center py-16">
                        <div className={`inline-block px-6 py-4 rounded-xl border ${rateLimited
                                ? 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800'
                                : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                            }`}>
                            <p className={`text-sm font-medium ${rateLimited ? 'text-amber-800 dark:text-amber-200' : 'text-red-800 dark:text-red-200'
                                }`}>
                                {error}
                            </p>
                        </div>
                    </div>
                )}

                {/* Content */}
                {!loading && !error && (
                    <>
                        <ProjectFilters
                            languages={languages}
                            selectedLanguage={selectedLanguage}
                            selectedType={selectedType}
                            searchQuery={searchQuery}
                            onLanguageChange={handleLanguageChange}
                            onTypeChange={handleTypeChange}
                            onSearchChange={handleSearchChange}
                        />

                        {/* Empty state */}
                        {filteredRepos.length === 0 && (
                            <div className="text-center py-16">
                                <p className="text-(--color-text-body) text-lg mb-2">No projects found</p>
                                <p className="text-(--color-text-body) text-sm">
                                    Try adjusting your filters or search query
                                </p>
                            </div>
                        )}

                        {/* Repo grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {visibleRepos.map((repo, index) => (
                                <RepoCard key={repo.id} repo={repo} index={index} />
                            ))}
                        </div>

                        {/* Load More */}
                        {hasMore && (
                            <div className="text-center mt-10">
                                <button
                                    onClick={handleLoadMore}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-(--color-accent) text-white font-medium hover:bg-(--color-accent-hover) transition-all duration-200 hover:scale-105 shadow-lg shadow-(--color-accent)/25"
                                >
                                    Load More
                                    <span className="text-sm opacity-75">
                                        ({filteredRepos.length - visibleCount} remaining)
                                    </span>
                                </button>
                            </div>
                        )}

                        {/* Result count */}
                        {filteredRepos.length > 0 && (
                            <p className="text-center mt-6 text-sm text-(--color-text-body)">
                                Showing {Math.min(visibleCount, filteredRepos.length)} of{' '}
                                {filteredRepos.length} projects
                            </p>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
