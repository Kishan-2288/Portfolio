import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Github, Code2, GitCommit, ExternalLink } from "lucide-react";
import { profile } from "./data";
import { useGithubData, useCodolioData } from "./liveData";
import SubmissionHeatmap from "./SubmissionHeatmap";

export default function CodingActivity() {
  const github = useGithubData();
  const codolio = useCodolioData();
  const [period, setPeriod] = useState("year");
  const repos = useMemo(() => github.repos.slice().sort((a,b) => new Date(b.updated_at)-new Date(a.updated_at)).slice(0,5), [github.repos]);
  const totalStars = github.repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const totalForks = github.repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const codingStats = codolio.data;
  return <section className="section-wrap activity-section" id="activity">
    <div className="section-heading"><span className="eyebrow">06 / IN THE FLOW</span><h2>Code in motion<span className="dot">.</span></h2><p>A live snapshot of my public coding footprint.</p></div>
    <div className="activity-grid">
      <motion.div className="activity-panel github-panel" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <div className="activity-panel-head"><div><span className="activity-label"><Github size={14}/> GITHUB ACTIVITY</span><h3>Open source footprint</h3></div><a href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub"><ExternalLink size={16}/></a></div>
        {github.loading ? <p className="live-message">Loading GitHub profile…</p> : github.user ? <>
          <div className="github-stats">
            <div><b>{github.user.public_repos}</b><span>PUBLIC REPOS</span></div>
            <div><b>{github.user.followers}</b><span>FOLLOWERS</span></div>
            <div><b>{totalStars}</b><span>STARS</span></div>
            <div><b>{totalForks}</b><span>FORKS</span></div>
          </div>
          <div className="contribution-wrap"><div className="contribution-title"><span>CONTRIBUTION GRAPH</span><span className="mono">PUBLIC ACTIVITY</span></div>
            <img className="contribution-graph" src={`https://ghchart.rshah.org/8b72e8/${profile.githubUsername}`} alt="GitHub contribution graph" loading="lazy"/>
          </div>
          <div className="repo-heading"><span>RECENT REPOSITORIES</span><span>{github.repos.length} fetched</span></div>
          <div className="repo-list">{repos.map(repo => <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><span><b>{repo.name}</b><small>{repo.description || "No description added yet"}</small></span><span className="repo-meta">★ {repo.stargazers_count} <ExternalLink size={12}/></span></a>)}</div>
        </> : <p className="live-message">{github.error || "GitHub profile data unavailable."} Check the username in src/data.js or try again later.</p>}
      </motion.div>
      <motion.div className="activity-panel leetcode-panel" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}>
        <div className="activity-panel-head"><div><span className="activity-label"><Code2 size={14}/> CODOLIO ACTIVITY</span><h3>Problems solved across platforms</h3></div><a href={profile.codolio} target="_blank" rel="noreferrer" aria-label="Open Codolio profile"><ExternalLink size={16}/></a></div>
        {codingStats ? <>
          <div className="lc-total"><strong>{codingStats.solved.toLocaleString()}</strong><span>PROBLEMS SOLVED</span></div>
          <div className="lc-footer"><span>TRACKED PLATFORMS <b>{codingStats.platforms}</b></span><span>SOURCE <b>CODOLIO</b></span></div>
        </> : <div className="leetcode-empty"><div className="lc-empty-icon"><Activity size={28}/></div><h4>{codolio.loading ? "Fetching Codolio stats…" : "Codolio stats unavailable"}</h4><p>{codolio.error || "The live total will appear here when Codolio data is available."}</p><a href={profile.codolio} target="_blank" rel="noreferrer">Open Codolio <ExternalLink size={13}/></a></div>}
        <div className="activity-note">Live total from your Codolio coding profiles. Codolio controls how often source stats refresh.</div>
      </motion.div>
    </div>
    <div className="submission-section">
      <div className="submission-section-title"><span className="activity-label"><Code2 size={14}/> CODOLIO PROBLEM-SOLVING ACTIVITY</span><h3>Submission history</h3></div>
      <SubmissionHeatmap />
    </div>
  </section>;
}
