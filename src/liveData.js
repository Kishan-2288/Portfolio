import { useEffect, useState } from "react";
import { profile } from "./data";

export function useGithubData() {
  const [state, setState] = useState({ loading: true, user: null, repos: [], error: "" });
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUsername}`),
          fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`)
        ]);
        if (!userRes.ok || !repoRes.ok) throw new Error("GitHub API unavailable or rate limit reached.");
        const user = await userRes.json();
        const repos = await repoRes.json();
        if (active) setState({ loading: false, user, repos: Array.isArray(repos) ? repos : [], error: "" });
      } catch (e) {
        if (active) setState({ loading: false, user: null, repos: [], error: e.message });
      }
    }
    load();
    return () => { active = false; };
  }, []);
  return state;
}

export function useCodolioData() {
  const [state, setState] = useState({ loading: true, data: null, error: "" });
  useEffect(() => {
    let active = true;
    fetch("/api/codolio")
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Codolio stats are unavailable.");
        return result;
      })
      .then(data => { if (active) setState({ loading: false, data, error: "" }); })
      .catch(error => { if (active) setState({ loading: false, data: null, error: error.message }); });
    return () => { active = false; };
  }, []);
  return state;
}
