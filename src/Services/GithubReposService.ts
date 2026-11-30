import { githubProfile } from "./GithubProfileService";
import ApiService from "./ApiService";

class GithubReposService extends ApiService {
    protected async loadData(): Promise<unknown> {
        const profile = await githubProfile.getData() as { repos_url: string };
        const response = await fetch(`${profile.repos_url}?per_page=100&sort=updated`);
        return this.setData(response);
    }
}

export const githubRepos = new GithubReposService()
