"use client";

import { useEffect, useState } from "react";
import { portfolioData, type Project } from "@/data/config";

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
}

const CACHE_KEY = `gh_repos_${portfolioData.githubUsername}`;

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Returns curated GitHub repository projects immediately and syncs any newly
 * published non-fork repositories from GitHub for the configured username.
 */
export function useGitHubProjects(): Project[] {
  const [projects, setProjects] = useState<Project[]>(portfolioData.projects);

  useEffect(() => {
    const username = portfolioData.githubUsername;
    if (!username) return;

    const controller = new AbortController();

    async function loadRepos() {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        let repos: GitHubRepo[] | null = cached ? JSON.parse(cached) : null;

        if (!repos) {
          const res = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
            { signal: controller.signal }
          );
          if (!res.ok) return;
          repos = (await res.json()) as GitHubRepo[];
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos));
        }

        if (!Array.isArray(repos)) return;

        const merged: Project[] = [];
        const seen = new Set<string>();

        // Keep curated projects first, enriched with live homepage if present
        for (const curated of portfolioData.projects) {
          const key = (curated.repoName || curated.id).toLowerCase();
          const live = repos.find((r) => r.name.toLowerCase() === key);
          seen.add(key);
          merged.push({
            ...curated,
            liveUrl:
              curated.liveUrl ||
              (live?.homepage && live.homepage.startsWith("http") ? live.homepage : undefined),
          });
        }

        // Append any newly created non-fork repositories from GitHub
        for (const repo of repos) {
          const key = repo.name.toLowerCase();
          if (seen.has(key) || repo.fork) continue;
          if (!repo.description && !repo.language) continue;
          seen.add(key);

          const tags = [
            ...(repo.language ? [repo.language] : []),
            ...(repo.topics?.slice(0, 2) ?? []),
          ];

          merged.push({
            id: repo.name,
            repoName: repo.name,
            title: formatRepoTitle(repo.name),
            description:
              repo.description?.replace(/^"+|"+$/g, "") ||
              `Open-source ${repo.language || "software"} repository on GitHub.`,
            image: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
            link: repo.html_url,
            liveUrl:
              repo.homepage && repo.homepage.startsWith("http") ? repo.homepage : undefined,
            tags: tags.length ? tags : ["GitHub"],
          });
        }

        setProjects(merged);
      } catch {
        // Ignore abort/network errors and keep curated projects
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  return projects;
}
