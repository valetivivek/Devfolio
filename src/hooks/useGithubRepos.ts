import { useState, useEffect, useRef, useCallback } from 'react';

export interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    updated_at: string;
    topics: string[];
    fork: boolean;
}

interface UseGithubReposReturn {
    repos: GitHubRepo[];
    loading: boolean;
    error: string | null;
    rateLimited: boolean;
    totalStars: number;
    refetch: () => void;
}

const CACHE_KEY = 'devfolio_github_repos';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCachedRepos(username: string): GitHubRepo[] | null {
    try {
        const cached = localStorage.getItem(`${CACHE_KEY}_${username}`);
        if (!cached) return null;
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp > CACHE_DURATION) {
            localStorage.removeItem(`${CACHE_KEY}_${username}`);
            return null;
        }
        return data;
    } catch {
        return null;
    }
}

function setCachedRepos(username: string, repos: GitHubRepo[]) {
    try {
        localStorage.setItem(
            `${CACHE_KEY}_${username}`,
            JSON.stringify({ data: repos, timestamp: Date.now() })
        );
    } catch {
        // localStorage full or unavailable
    }
}

export function useGithubRepos(username: string): UseGithubReposReturn {
    const [repos, setRepos] = useState<GitHubRepo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [rateLimited, setRateLimited] = useState(false);
    const fetchedRef = useRef(false);

    const fetchRepos = useCallback(async () => {
        if (!username || username === 'YOUR_GITHUB_USERNAME') {
            setRepos([]);
            setLoading(false);
            setError('Please set your GitHub username in the .env file (VITE_GITHUB_USERNAME)');
            return;
        }

        // Check cache first
        const cached = getCachedRepos(username);
        if (cached) {
            setRepos(cached);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);
        setRateLimited(false);

        try {
            const response = await fetch(
                `https://api.github.com/users/${username}/repos?per_page=100&sort=updated&type=owner`,
                {
                    headers: {
                        'Accept': 'application/vnd.github.v3+json',
                    },
                }
            );

            if (response.status === 403) {
                const rateLimitReset = response.headers.get('X-RateLimit-Reset');
                const resetTime = rateLimitReset
                    ? new Date(parseInt(rateLimitReset) * 1000).toLocaleTimeString()
                    : 'soon';
                setRateLimited(true);
                setError(`GitHub API rate limit exceeded. Resets at ${resetTime}. Try again later.`);
                setLoading(false);
                return;
            }

            if (response.status === 404) {
                setError(`GitHub user "${username}" not found. Check your VITE_GITHUB_USERNAME.`);
                setLoading(false);
                return;
            }

            if (!response.ok) {
                setError(`Failed to fetch repos (HTTP ${response.status})`);
                setLoading(false);
                return;
            }

            const data: GitHubRepo[] = await response.json();
            const ownRepos = data.filter((repo) => !repo.fork);
            setCachedRepos(username, ownRepos);
            setRepos(ownRepos);
        } catch (err) {
            setError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    }, [username]);

    useEffect(() => {
        if (!fetchedRef.current) {
            fetchedRef.current = true;
            fetchRepos();
        }
    }, [fetchRepos]);

    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

    const refetch = useCallback(() => {
        fetchedRef.current = false;
        if (username) {
            localStorage.removeItem(`${CACHE_KEY}_${username}`);
        }
        fetchedRef.current = true;
        fetchRepos();
    }, [fetchRepos, username]);

    return { repos, loading, error, rateLimited, totalStars, refetch };
}
