import Icons from '../assets/icons/Icons';
import { siteConfig, type FilterType } from '../config/siteConfig';

interface ProjectFiltersProps {
    languages: string[];
    selectedLanguage: string;
    selectedType: FilterType;
    searchQuery: string;
    onLanguageChange: (lang: string) => void;
    onTypeChange: (type: FilterType) => void;
    onSearchChange: (query: string) => void;
}

export default function ProjectFilters({
    languages,
    selectedLanguage,
    selectedType,
    searchQuery,
    onLanguageChange,
    onTypeChange,
    onSearchChange,
}: ProjectFiltersProps) {
    return (
        <div className="space-y-4 mb-8">
            {/* Search bar */}
            <div className="relative max-w-md mx-auto">
                <Icons.search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-body)"
                />
                <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-(--color-card) border border-(--color-border) text-(--color-text-heading) placeholder:text-(--color-text-body)/50 focus:border-(--color-accent) focus:outline-none transition-colors text-sm"
                    aria-label="Search projects by name or description"
                />
            </div>

            {/* Filter row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {/* Type tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter by type">
                    {siteConfig.filterTypes.map((filterType) => (
                        <button
                            key={filterType.value}
                            onClick={() => onTypeChange(filterType.value)}
                            role="tab"
                            aria-selected={selectedType === filterType.value}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${selectedType === filterType.value
                                    ? 'bg-(--color-accent) text-white shadow-md'
                                    : 'bg-(--color-card) text-(--color-text-body) border border-(--color-border) hover:border-(--color-accent) hover:text-(--color-accent)'
                                }`}
                        >
                            {filterType.label}
                        </button>
                    ))}
                </div>

                {/* Language dropdown */}
                <div className="relative">
                    <Icons.filter
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-body) pointer-events-none"
                    />
                    <select
                        value={selectedLanguage}
                        onChange={(e) => onLanguageChange(e.target.value)}
                        className="appearance-none pl-8 pr-8 py-2 rounded-lg bg-(--color-card) border border-(--color-border) text-(--color-text-heading) text-sm cursor-pointer focus:border-(--color-accent) focus:outline-none transition-colors"
                        aria-label="Filter by programming language"
                    >
                        <option value="all">All Languages</option>
                        {languages.map((lang) => (
                            <option key={lang} value={lang}>
                                {lang}
                            </option>
                        ))}
                    </select>
                    <Icons.chevronDown
                        size={14}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-(--color-text-body) pointer-events-none"
                    />
                </div>
            </div>
        </div>
    );
}
