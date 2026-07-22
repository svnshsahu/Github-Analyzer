class GithubService {
    // Fetch GitHub user profile
    async getProfile(username) {
        try {
            const response = await fetch(
                `https://api.github.com/users/${username}`
            );

            if (!response.ok) {
                throw new Error("GitHub user not found");
            }

            return await response.json();
        } catch (error) {
            console.error("Get Profile Error:", error);
            throw error;
        }
    }

    // Fetch user's repositories
    async getRepositories(username) {
        try {
            const response = await fetch(
                `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
            );

            if (!response.ok) {
                throw new Error("Unable to fetch repositories");
            }

            return await response.json();
        } catch (error) {
            console.error("Get Repositories Error:", error);
            throw error;
        }
    }

    // Fetch both profile and repositories together
    async getGithubData(username) {
        try {
            const [profile, repositories] = await Promise.all([
                this.getProfile(username),
                this.getRepositories(username),
            ]);

            return {
                profile,
                repositories,
            };
        } catch (error) {
            console.error("GitHub Data Error:", error);
            throw error;
        }
    }
}

const githubService = new GithubService();

export default githubService;