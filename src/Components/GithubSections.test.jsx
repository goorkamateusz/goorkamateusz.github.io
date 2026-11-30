import React from "react";
import { vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import GithubProfile, { ProfileMetaCloud } from "./GithubProfile";
import ReposList from "./ReposList";
import { githubProfile } from "Services/GithubProfileService";
import { githubRepos } from "Services/GithubReposService";

vi.mock("Services/GithubProfileService", () => ({
    githubProfile: { getData: vi.fn() }
}));

vi.mock("Services/GithubReposService", () => ({
    githubRepos: { getData: vi.fn() }
}));

const profileService = { githubProfile };
const reposService = { githubRepos };

function createRepo(overrides) {
    return {
        id: 1,
        name: "repo",
        html_url: "https://github.com/goorkamateusz/repo",
        description: "Repo",
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        pushed_at: "2025-01-01T00:00:00Z",
        archived: false,
        disabled: false,
        fork: false,
        ...overrides
    };
}

describe("GitHub profile and repositories sections", () => {
    beforeEach(() => {
        profileService.githubProfile.getData.mockReset();
        reposService.githubRepos.getData.mockReset();
    });

    it("renders compact profile details with optional metadata", async () => {
        profileService.githubProfile.getData.mockResolvedValue({
            login: "goorkamateusz",
            name: "Mateusz",
            html_url: "https://github.com/goorkamateusz",
            avatar_url: "https://example.com/avatar.png",
            bio: "Building minimal apps.",
            location: "Poland",
            company: "ACME",
            email: "hello@example.com"
        });

        render(
            <>
                <GithubProfile />
                <ProfileMetaCloud />
            </>
        );

        await waitFor(() => {
            expect(screen.getByText("Mateusz")).not.toBeNull();
        });

        expect(screen.getByText("@goorkamateusz")).not.toBeNull();
        expect(screen.getByText("Building minimal apps.")).not.toBeNull();
        expect(screen.getByText("Poland")).not.toBeNull();
        expect(screen.getByText("ACME")).not.toBeNull();
        expect(screen.getByText("hello@example.com")).not.toBeNull();
        // Verify that the link is not rendered (removed in minimal design)
        expect(screen.queryByRole("link", { name: /open goorkamateusz github profile/i })).toBeNull();
    });

    it("shows graceful error states for profile and repositories", async () => {
        profileService.githubProfile.getData.mockRejectedValue(new Error("network"));
        reposService.githubRepos.getData.mockRejectedValue(new Error("network"));

        render(
            <>
                <GithubProfile />
                <ReposList />
            </>
        );

        await waitFor(() => {
            expect(screen.getByText("Profile is temporarily unavailable.")).not.toBeNull();
        });

        await waitFor(() => {
            expect(screen.getByText("Repositories are temporarily unavailable.")).not.toBeNull();
        });

        expect(screen.getByRole("link", { name: /see all repositories on github/i })).not.toBeNull();
    });

    it("filters and sorts repositories by stars and activity", async () => {
        reposService.githubRepos.getData.mockResolvedValue([
            createRepo({ id: 1, name: "immich-folder-album-creator", html_url: "https://github.com/goorkamateusz/immich-folder-album-creator", stargazers_count: 4, pushed_at: "2026-01-01T00:00:00Z" }),
            createRepo({ id: 2, name: "8051-Assembler-Examples", html_url: "https://github.com/goorkamateusz/8051-Assembler-Examples", stargazers_count: 10, pushed_at: "2024-01-01T00:00:00Z" }),
            createRepo({ id: 3, name: "praca-dyplomowa-szablon", html_url: "https://github.com/goorkamateusz/praca-dyplomowa-szablon", stargazers_count: 4, pushed_at: "2026-11-01T00:00:00Z" }),
            createRepo({ id: 6, name: "Minesweeper", html_url: "https://github.com/goorkamateusz/Minesweeper", stargazers_count: 4, pushed_at: "2026-10-01T00:00:00Z" }),
            createRepo({ id: 7, name: "PustePytania", html_url: "https://github.com/goorkamateusz/PustePytania", stargazers_count: 2, pushed_at: "2026-09-01T00:00:00Z" }),
            createRepo({ id: 8, name: "InstagramPlanner", html_url: "https://github.com/goorkamateusz/InstagramPlanner", stargazers_count: 3, pushed_at: "2026-08-01T00:00:00Z" }),
            createRepo({ id: 4, name: "archived", html_url: "https://github.com/goorkamateusz/archived", archived: true, stargazers_count: 50 }),
            createRepo({ id: 5, name: "forked", html_url: "https://github.com/goorkamateusz/forked", fork: true, stargazers_count: 99 })
        ]);

        render(<ReposList />);

        await waitFor(() => {
            expect(screen.getByRole("link", { name: /open immich-folder-album-creator repository on github/i })).not.toBeNull();
        });

        const links = screen.getAllByRole("link", { name: /open .* repository on github/i });
        // Without language filters, repositories follow GitHub's pinned order.
        expect(links[0].getAttribute("href")).toBe("https://github.com/goorkamateusz/immich-folder-album-creator");
        expect(links[1].getAttribute("href")).toBe("https://github.com/goorkamateusz/8051-Assembler-Examples");
        expect(links[2].getAttribute("href")).toBe("https://github.com/goorkamateusz/praca-dyplomowa-szablon");
        expect(links[3].getAttribute("href")).toBe("https://github.com/goorkamateusz/Minesweeper");
        expect(screen.queryByText("archived")).toBeNull();
        expect(screen.queryByText("forked")).toBeNull();
    });
});
