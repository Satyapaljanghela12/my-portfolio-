import { ArrowUpRight, Download } from "lucide-react";
import { github, linkedin, resume } from "@/lib/profile";
import SectionTitle from "./SectionTitle";
import TechStack from "./TechStack";
import { Avatar } from "./Pixels";
import MusicPlayer from "./MusicPlayer";
import Content from "./Content";
import Services from "./Services";

export default function About() {
  return (
    <section id="about" className="wrap section about">
      <SectionTitle accent="me">About</SectionTitle>
      <div className="desk">
        <a className="badge" href={linkedin} target="_blank" rel="noopener noreferrer">
          <div className="lanyard" />
          <Avatar />
          <strong>Satyapal Janghela</strong>
          <span>RGPV • Bhopal</span>
          <small>LinkedIn <ArrowUpRight size={14} /></small>
        </a>
        <div className="desk-note">
          <p>I study computer science at RGPV in Bhopal, where I also run workshops with our AWS Cloud Club.</p>
          <p>My favorite part of building software is the first time someone else uses it.</p>
        </div>
        <div className="desk-things">
          <a className="floppy" href={resume} download><span>resume.pdf <Download size={17} /></span></a>
          <a className="sticker" href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <div className="tape"><b>PROLOGUE</b><MusicPlayer text /></div>
        </div>
      </div>
      <Content />
      <Services />
      <TechStack />
    </section>
  );
}
