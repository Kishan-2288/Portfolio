import { useEffect, useState } from "react";
import { profile } from "./data";

export function useGithubData() {
  const [state, setState] = useState({ loading: true, user: null, repos: [], error: "" });
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const userRes = await fetch(`https://api.github.com/users/${profile.githubUsername}`);
        const user = await userRes.json().catch(() => ({}));
        if (!userRes.ok) throw new Error(user.message || "GitHub profile is unavailable.");

        const pageCount = Math.max(1, Math.ceil((Number(user.public_repos) || 0) / 100));
        const repoResponses = await Promise.all(Array.from({ length: pageCount }, (_, index) =>
          fetch(`https://api.github.com/users/${profile.githubUsername}/repos?type=owner&sort=updated&per_page=100&page=${index + 1}`)
        ));
        const reposByPage = await Promise.all(repoResponses.map(async response => {
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(data.message || "GitHub repositories are unavailable.");
          return Array.isArray(data) ? data : [];
        }));
        const repos = reposByPage.flat();
        if (active) setState({ loading: false, user, repos, error: "" });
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
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Codolio stats are unavailable.");
        if (!Number.isFinite(result.solved) || !Number.isFinite(result.platforms)) {
          throw new Error("Codolio returned incomplete profile stats.");
        }
        return result;
      })
      .then(data => { if (active) setState({ loading: false, data, error: "" }); })
      .catch(error => { if (active) setState({ loading: false, data: null, error: error.message }); });
    return () => { active = false; };
  }, []);
  return state;
}

export function useCodolioCalendar() {
  const [state, setState] = useState({ loading: true, data: null, error: "" });
  useEffect(() => {
    let active = true;
    fetch("/api/codolio")
      .then(async response => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Codolio activity is unavailable.");
        if (!result.activity?.calendar) {
          throw new Error(result.activityError || "Codolio activity calendar is unavailable.");
        }
        return result.activity;
      })
      .then(data => { if (active) setState({ loading: false, data, error: "" }); })
      .catch(error => { if (active) setState({ loading: false, data: null, error: error.message }); });
    return () => { active = false; };
  }, []);
  return state;
}
