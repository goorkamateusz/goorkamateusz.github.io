import * as React from "react";
import { githubRepos } from "Services/GithubReposService";
import { Repo, RepoData } from "./Repo";
import './ContentItem.css'

const DEFAULT_DISPLAY_COUNT = 6;
const DISPLAY_OPTIONS = [6, 8, 0]; // 0 means "Show All"
const PROFILE_REPOS_LINK = "https://github.com/goorkamateusz?tab=repositories";
const PINNED_REPO_NAMES = [
    "immich-folder-album-creator",
    "8051-Assembler-Examples",
    "praca-dyplomowa-szablon",
    "Minesweeper",
    "PustePytania",
    "InstagramPlanner"
];

export default function ReposList() {
    const [repos, setRepos] = React.useState<RepoData[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [selectedLanguages, setSelectedLanguages] = React.useState<Set<string>>(new Set());
    const [displayCount, setDisplayCount] = React.useState(DEFAULT_DISPLAY_COUNT);

    const sortRule = React.useCallback((a: RepoData, b: RepoData) => {
        const byStars = b.stargazers_count - a.stargazers_count;
        if (byStars !== 0) {
            return byStars;
        }
        // Secondary sort by updated date (newest first)
        return new Date(b.pushed_at ?? "").getTime() - new Date(a.pushed_at ?? "").getTime();
    }, []);

    React.useEffect(() => {
        let isMounted = true;

        githubRepos.getData()
            .then((value: unknown) => {
                if (!isMounted) {
                    return;
                }

                const list = (Array.isArray(value) ? value : []) as RepoData[];
                const base = list
                    .filter((repo) => !repo.archived && !repo.disabled && (!repo.fork || repo.name === "immich-folder-album-creator"))
                    .sort(sortRule);

                const meaningful = base.filter((repo) =>
                    repo.stargazers_count > 0 ||
                    repo.forks_count > 0 ||
                    Boolean(repo.description?.trim()) ||
                    Boolean(repo.language)
                );

                const selected = [...meaningful];
                for (const repo of base) {
                    if (selected.length >= DEFAULT_DISPLAY_COUNT * 2) {
                        break;
                    }

                    if (!selected.find((candidate) => candidate.id === repo.id)) {
                        selected.push(repo);
                    }
                }

                setRepos(selected);
                setError(null);
                setLoading(false);
            })
            .catch(() => {
                if (!isMounted) {
                    return;
                }

                setError("Repositories are temporarily unavailable.");
                setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [sortRule]);

    const uniqueLanguages = React.useMemo(() => {
        const languages = new Set<string>();
        repos.forEach((repo) => {
            if (repo.language) {
                languages.add(repo.language);
            }
        });
        return Array.from(languages).sort();
    }, [repos]);

    const filteredRepos = React.useMemo(() => {
        let filtered = repos;

        if (selectedLanguages.size > 0) {
            filtered = filtered.filter((repo) => repo.language && selectedLanguages.has(repo.language));
            filtered.sort(sortRule);
        } else {
            const pinned = PINNED_REPO_NAMES
                .map((name) => repos.find((repo) => repo.name === name))
                .filter((repo): repo is RepoData => Boolean(repo));
            filtered = pinned;
        }

        const count = displayCount === 0 ? filtered.length : displayCount;
        return filtered.slice(0, count);
    }, [repos, selectedLanguages, displayCount, sortRule]);

    const handleLanguageToggle = (language: string) => {
        const updated = new Set(selectedLanguages);
        if (updated.has(language)) {
            updated.delete(language);
        } else {
            updated.add(language);
        }
        setSelectedLanguages(updated);
    };

    return (
        <>
            <div className="repos-filters">
                <div className="language-filter" role="group" aria-label="Filter by language">
                    {uniqueLanguages.map((language) => (
                        <button
                            key={language}
                            className={`language-tag ${selectedLanguages.has(language) ? 'active' : ''}`}
                            onClick={() => handleLanguageToggle(language)}
                            aria-label={`Filter by ${language}`}
                            aria-pressed={selectedLanguages.has(language)}
                        >
                            {language}
                        </button>
                    ))}
                </div>

                {selectedLanguages.size > 0 && (
                    <div className="filter-badge" aria-label={`${filteredRepos.length} repositories matching filters`}>
                        {filteredRepos.length}
                    </div>
                )}
            </div>

            <div className="cnt-list repos-list">
                {loading && Array.from({ length: DEFAULT_DISPLAY_COUNT }).map((_, index) => (
                    <div key={index} className="cnt-item repo-card repo-skeleton" aria-hidden="true">
                        <div className="name skeleton-line"></div>
                        <div className="description skeleton-line"></div>
                        <div className="description skeleton-line short"></div>
                    </div>
                ))}

                {!loading && !error && filteredRepos.map((repo) => <Repo key={repo.id} repo={repo} />)}

                {!loading && error && (
                    <div className="cnt-item repo-card repo-state" role="status">
                        <div className="name">GitHub repositories</div>
                        <div className="description">{error}</div>
                    </div>
                )}

                {!loading && !error && filteredRepos.length === 0 && (
                    <div className="cnt-item repo-card repo-state" role="status">
                        <div className="name">No repositories</div>
                        <div className="description">No repositories match your filters.</div>
                    </div>
                )}
            </div>

            <div className="see-all-link-container">
                <a href={PROFILE_REPOS_LINK} target="_blank" rel="noreferrer noopener" aria-label="See all repositories on GitHub" className="see-all-link">
                    See all repositories →
                </a>
            </div>

            <div className="repos-display-selector">
                <label htmlFor="display-select" className="filter-label">Display:</label>
                <select
                    id="display-select"
                    className="filter-select"
                    value={displayCount}
                    onChange={(e) => setDisplayCount(parseInt(e.target.value, 10))}
                    aria-label="Number of repositories to display"
                >
                    {DISPLAY_OPTIONS.map((count) => (
                        <option key={count} value={count}>
                            {count === 0 ? "Show All" : count}
                        </option>
                    ))}
                </select>
            </div>
        </>
    );
}