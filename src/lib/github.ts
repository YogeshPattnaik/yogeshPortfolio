// src/lib/github.ts

// Basic type definition for a GitHub repository
export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

const GITHUB_API_URL = "https://api.github.com";

/**
 * Fetches public repositories for a given GitHub username.
 * The username is read from the GITHUB_USERNAME environment variable.
 * @returns {Promise<GitHubRepo[]>} A promise that resolves to an array of repository objects.
 * @throws {Error} If the GITHUB_USERNAME is not set or if the API request fails.
 */
export async function getRepositories(): Promise<GitHubRepo[]> {
  const username = process.env.GITHUB_USERNAME;

  if (!username) {
    console.warn("GITHUB_USERNAME environment variable is not set. Using a default placeholder.");
    return []; // Return empty array if username is not set.
  }

  const response = await fetch(`${GITHUB_API_URL}/users/${username}/repos?sort=pushed&per_page=100`, {
    // Optionally add headers for authentication to get higher rate limits
    // headers: {
    //   Authorization: `token ${process.env.GITHUB_TOKEN}`,
    // },
    next: {
      revalidate: 3600, // Revalidate data at most once per hour
    }
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`GitHub user "${username}" not found.`);
    }
    throw new Error(`Failed to fetch repositories from GitHub. Status: ${response.status}`);
  }

  const data: GitHubRepo[] = await response.json();
  return data;
}
