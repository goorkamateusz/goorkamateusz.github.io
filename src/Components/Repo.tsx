import * as React from "react";

function ForkIcon() {
    return <svg className="svg fork" viewBox="0 0 16 16" version="1.1" width="16" height="16" role="img" aria-label="Fork count"><path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z"></path></svg>;
}

function StarIcon() {
    return <svg className="svg star" viewBox="0 0 16 16" version="1.1" width="16" height="16" role="img" aria-label="Star count"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25zm0 2.445L6.615 5.5a.75.75 0 01-.564.41l-3.097.45 2.24 2.184a.75.75 0 01.216.664l-.528 3.084 2.769-1.456a.75.75 0 01.698 0l2.77 1.456-.53-3.084a.75.75 0 01.216-.664l2.24-2.183-3.096-.45a.75.75 0 01-.564-.41L8 2.694v.001z"></path></svg>;
}

export type RepoData = {
    id: number;
    name: string;
    html_url: string;
    description?: string | null;
    language?: string | null;
    stargazers_count: number;
    forks_count: number;
    pushed_at?: string | null;
    archived?: boolean;
    disabled?: boolean;
    fork?: boolean;
};

export type RepoProps = { repo: RepoData };

export function Repo(props: RepoProps) {
    const metadata: React.ReactNode[] = [];

    if (props.repo.language) {
        metadata.push(
            <span key="language" className="repo-tag">
                {props.repo.language}
            </span>
        );
    }

    if (props.repo.stargazers_count > 0) {
        metadata.push(
            <span key="stars" className="repo-stat">
                <StarIcon />
                <span>{props.repo.stargazers_count}</span>
            </span>
        );
    }

    if (props.repo.forks_count > 0) {
        metadata.push(
            <span key="forks" className="repo-stat">
                <ForkIcon />
                <span>{props.repo.forks_count}</span>
            </span>
        );
    }

    return (
        <a
            className="cnt-item repo-card"
            href={props.repo.html_url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${props.repo.name} repository on GitHub`}
        >
            <div className="name">{props.repo.name}</div>
            <div className="description">{props.repo.description || "No description provided."}</div>
            <div className="tags">{metadata}</div>
        </a>
    );
}
