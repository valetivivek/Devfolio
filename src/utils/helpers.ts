import type { GitHubRepo } from '../hooks/useGithubRepos';
import type { FilterType } from '../config/siteConfig';

export function formatDate(isoString: string): string {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
}

export function getUniqueLanguages(repos: GitHubRepo[]): string[] {
    const languages = repos
        .map((repo) => repo.language)
        .filter((lang): lang is string => lang !== null);
    return [...new Set(languages)].sort();
}

export function filterRepos(
    repos: GitHubRepo[],
    {
        language,
        type,
        search,
    }: {
        language: string;
        type: FilterType;
        search: string;
    }
): GitHubRepo[] {
    let filtered = [...repos];

    // Filter by language
    if (language && language !== 'all') {
        filtered = filtered.filter((repo) => repo.language === language);
    }

    // Filter by search
    if (search.trim()) {
        const searchLower = search.toLowerCase().trim();
        filtered = filtered.filter(
            (repo) =>
                repo.name.toLowerCase().includes(searchLower) ||
                (repo.description && repo.description.toLowerCase().includes(searchLower))
        );
    }

    // Sort/filter by type
    switch (type) {
        case 'featured':
            filtered = filtered
                .filter(
                    (repo) =>
                        repo.topics?.includes('featured') || repo.stargazers_count > 0
                )
                .sort((a, b) => b.stargazers_count - a.stargazers_count)
                .slice(0, 6);
            break;
        case 'most-starred':
            filtered.sort((a, b) => b.stargazers_count - a.stargazers_count);
            break;
        case 'recently-updated':
            filtered.sort(
                (a, b) =>
                    new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
            );
            break;
        case 'all':
        default:
            filtered.sort(
                (a, b) =>
                    new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
            );
            break;
    }

    return filtered;
}

// Language color map
export const languageColors: Record<string, string> = {
    JavaScript: '#F7DF1E',
    TypeScript: '#3178C6',
    Python: '#3572A5',
    Java: '#B07219',
    'C++': '#F34B7D',
    C: '#555555',
    'C#': '#239120',
    Go: '#00ADD8',
    Rust: '#DEA584',
    Ruby: '#CC342D',
    PHP: '#777BB4',
    Swift: '#FA7343',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    HTML: '#E34C26',
    CSS: '#563D7C',
    Shell: '#89E051',
    Lua: '#000080',
    Vue: '#41B883',
    Svelte: '#FF3E00',
};
