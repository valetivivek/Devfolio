import { useState, useEffect } from 'react';
import Icons from '../assets/icons/Icons';

export default function ThemeToggle() {
    const [dark, setDark] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('devfolio-theme');
            if (stored) return stored === 'dark';
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (dark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('devfolio-theme', dark ? 'dark' : 'light');
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="relative p-2 rounded-lg bg-(--color-secondary) text-(--color-text-body) hover:text-(--color-accent) transition-colors duration-200"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            <span className="block transition-transform duration-300" style={{ transform: dark ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                {dark ? <Icons.sun size={20} /> : <Icons.moon size={20} />}
            </span>
        </button>
    );
}
