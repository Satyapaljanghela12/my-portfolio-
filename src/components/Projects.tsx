"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Expand, LayoutGrid, X } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { featuredProjects, otherProjects, type Project } from "@/lib/projects";
import { centerPointer, followPointer } from "@/lib/pointer";
import SectionTitle from "./SectionTitle";
import { GitHubIcon } from "./SocialLinks";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} live site`}>
        Live site <ArrowUpRight size={16} />
      </a>
      {project.source && (
        <a href={project.source} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
          <GitHubIcon size={16} /> GitHub
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = `${project.slug}-title`;
  const screenshot = `/projects/${project.slug}-preview.webp`;

  function showPreview() {
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <article className="project">
      <button
        className={`cover ${project.slug}`}
        style={{ viewTransitionName: `cover-${project.slug}` }}
        onClick={showPreview}
        onPointerMove={followPointer}
        onPointerLeave={centerPointer}
        aria-label={`Preview ${project.title}`}
        aria-haspopup="dialog"
      >
        <span className="site-frame" aria-hidden="true">
          <span className="browser-bar">
            <span className="window-dots" />
            {new URL(project.live).hostname.replace(/^www\./, "")}
          </span>
          <Image
            src={screenshot}
            loading="eager"
            width={1280}
            height={780}
            sizes="(max-width: 760px) 85vw, (max-width: 1400px) 50vw, 695px"
            alt=""
          />
        </span>
        <span className="expand-icon"><Expand size={17} /></span>
      </button>
      <div className="project-copy">
        <small>{project.category}</small>
        <h3><button onClick={showPreview} aria-haspopup="dialog">{project.title}</button></h3>
        <p>{project.description}</p>
        <ProjectLinks project={project} />
      </div>
      <dialog
        className="preview"
        ref={dialog}
        aria-labelledby={heading}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="preview-body">
          <div className="preview-heading">
            <h3 id={heading}>{project.title}</h3>
            <button className="icon-button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <X size={22} />
            </button>
          </div>
          <Image
            className="preview-image"
            src={screenshot}
            alt={`${project.title} homepage`}
            width={1280}
            height={780}
            sizes="(max-width: 720px) 90vw, 630px"
          />
          <p className="eyebrow">{project.category}</p>
          <p>{project.details}</p>
          <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          <ProjectLinks project={project} />
        </div>
      </dialog>
    </article>
  );
}

export default function Projects() {
  const [all, setAll] = useState(false);
  function toggleLayout() {
    const update = () => setAll((previous) => !previous);
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  }

  return (
    <section id="projects" className="wrap section work">
      <div className="section-heading">
        <SectionTitle accent="work">{all ? "All" : "Selected"}</SectionTitle>
        <button
          className="text-link"
          onClick={toggleLayout}
          aria-expanded={all}
          aria-controls="project-collection"
        >
          {all ? <>Featured <LayoutGrid size={16} /></> : <>View all<span className="more-label"> projects</span> <ArrowRight size={18} /></>}
        </button>
      </div>
      <div id="project-collection" className={all ? "project-list" : "project-grid"}>
        {featuredProjects.map((project) => <ProjectCard project={project} key={project.slug} />)}
        {all && otherProjects.map((project) => (
          <article key={project.title} className="older-work">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="stack">{project.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
