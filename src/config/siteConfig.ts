export const siteConfig = {
    name: 'DevFolio',
    title: 'Full-Stack Developer',
    bio: "I'm a passionate developer who loves building modern web applications. I specialize in crafting elegant solutions with clean code and thoughtful design.",
    githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'YOUR_GITHUB_USERNAME',
    formspreeId: import.meta.env.VITE_FORMSPREE_ID || 'YOUR_FORM_ID',

    nav: [
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
    ],

    socials: [
        {
            name: 'GitHub',
            url: 'https://github.com/YOUR_GITHUB_USERNAME',
            icon: 'github',
        },
        {
            name: 'LinkedIn',
            url: 'https://linkedin.com/in/YOUR_LINKEDIN',
            icon: 'linkedin',
        },
        {
            name: 'Email',
            url: 'mailto:your@email.com',
            icon: 'email',
        },
    ],

    skills: [
        { name: 'React', icon: 'react' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Python', icon: 'python' },
        { name: 'HTML5', icon: 'html' },
        { name: 'CSS3', icon: 'css' },
        { name: 'Git', icon: 'git' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'MongoDB', icon: 'database' },
        { name: 'PostgreSQL', icon: 'database' },
        { name: 'Docker', icon: 'docker' },
    ],

    projectsPerPage: 6,

    filterTypes: [
        { label: 'All', value: 'all' },
        { label: 'Featured', value: 'featured' },
        { label: 'Most Starred', value: 'most-starred' },
        { label: 'Recently Updated', value: 'recently-updated' },
    ] as const,
};

export type FilterType = typeof siteConfig.filterTypes[number]['value'];
