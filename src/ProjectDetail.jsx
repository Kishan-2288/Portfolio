import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Image as ImageIcon } from "lucide-react";
import { projects } from "./data";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);
  if (!project) return <main className="detail-page section-wrap"><h1>Project not found</h1><Link to="/">Back to portfolio</Link></main>;
  return <main className="detail-page section-wrap">
    <Link className="back-link" to="/"><ArrowLeft size={15}/> BACK TO PORTFOLIO</Link>
    <span className="eyebrow">PROJECT / {project.number}</span>
    <h1>{project.name}<span className="dot">.</span></h1>
    <p className="detail-category">{project.category}</p>
    <p className="detail-lead">{project.longDescription}</p>
    <div className="detail-actions">{project.github && <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> View source <ArrowUpRight size={15}/></a>}{project.demo && <a className="button button-ghost" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live project</a>}</div>
    <div className="detail-columns">
      <section className="detail-block"><span className="eyebrow">WHAT IT DOES</span><h2>Highlights</h2><ul>{project.highlights.map(x=><li key={x}>{x}</li>)}</ul><span className="eyebrow detail-sub">MY CONTRIBUTION</span><p>{project.role}</p></section>
      <section className="detail-block"><span className="eyebrow">BUILT WITH</span><h2>Technology stack</h2><div className="project-tags">{project.stack.map(x=><span key={x}>{x}</span>)}</div></section>
    </div>
    <section className="screenshots-section"><span className="eyebrow">VISUAL WALKTHROUGH</span><h2>Project screenshots</h2><p className="screenshot-hint">Add your actual screenshots to the matching files in <code>public/projects/</code>. Until then, these visual placeholders keep the layout ready.</p>
      <div className="screenshot-grid">{project.screenshots.map((src,i)=><div className="screenshot-frame" key={src}><img src={src} alt={`${project.name} screenshot ${i+1}`} onError={e=>{e.currentTarget.style.display="none";e.currentTarget.nextSibling.style.display="grid"}}/><div className="screenshot-placeholder"><ImageIcon size={27}/><b>SCREENSHOT {i+1}</b><small>{src}</small></div></div>)}</div>
    </section>
    <Link className="back-link bottom-back" to="/"><ArrowLeft size={15}/> BACK TO ALL PROJECTS</Link>
  </main>;
}
