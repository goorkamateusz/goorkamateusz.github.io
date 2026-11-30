import * as React from "react";
import { githubProfile } from "Services/GithubProfileService";
import './GithubProfile.css';

type GithubProfileData = {
    login: string;
    html_url: string;
    avatar_url: string;
    name?: string | null;
    bio?: string | null;
    email?: string | null;
    location?: string | null;
    company?: string | null;
};

const PROFILE_ITEMS: Array<keyof Pick<GithubProfileData, "location" | "company" | "email">> = ["location", "company", "email"];

function isFilled(value?: string | null): value is string {
    return Boolean(value && value.trim().length > 0);
}

export function ProfileMetaCloud() {
    const [profile, setProfile] = React.useState<GithubProfileData | null>(null);

    React.useEffect(() => {
        let isMounted = true;

        githubProfile.getData()
            .then((value: unknown) => {
                if (isMounted) {
                    setProfile(value as GithubProfileData);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setProfile(null);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    if (!profile) {
        return null;
    }

    const items = PROFILE_ITEMS
        .map((key) => profile[key])
        .filter(isFilled);

    if (items.length === 0) {
        return null;
    }

    return (
        <div className="profile-meta-cloud" aria-label="Profile details">
            {items.map((item, index) => (
                <span key={`${item}-${index}`} className="profile-meta-tag">{item}</span>
            ))}
        </div>
    );
}

export default function GithubProfile() {
    const [profile, setProfile] = React.useState<GithubProfileData | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        let isMounted = true;

        githubProfile.getData()
            .then((value: unknown) => {
                if (!isMounted) {
                    return;
                }

                setProfile(value as GithubProfileData);
                setError(null);
                setLoading(false);
            })
            .catch(() => {
                if (!isMounted) {
                    return;
                }

                setError("Profile is temporarily unavailable.");
                setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) {
        return (
            <div className="profile profile-skeleton" aria-label="Loading GitHub profile">
                <div className="profile-header">
                    <div className="avatar-img skeleton-box"></div>
                    <div className="title-con">
                        <div className="title skeleton-line"></div>
                        <div className="subtitle skeleton-line short"></div>
                    </div>
                </div>
                <div className="description skeleton-line"></div>
                <div className="description skeleton-line short"></div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="profile profile-error" role="status">
                <p className="title">GitHub profile</p>
                <p className="description">{error ?? "Profile is unavailable."}</p>
                <a className="profile-link" href="https://github.com/goorkamateusz" target="_blank" rel="noreferrer noopener">
                    Open on GitHub
                </a>
            </div>
        );
    }

    return (
        <div className="profile">
            <div className="profile-header">
                <img
                    className="avatar-img"
                    src={profile.avatar_url}
                    alt={`${profile.login} avatar`}
                    loading="lazy"
                    width={126}
                    height={126}
                />
                <div className="profile-details">
                    <div className="title-con">
                        <p className="title">{profile.name || profile.login}</p>
                        <p className="subtitle">@{profile.login}</p>
                    </div>

                    {isFilled(profile.bio) && <p className="description">{profile.bio}</p>}
                </div>
            </div>
        </div>
    );
}