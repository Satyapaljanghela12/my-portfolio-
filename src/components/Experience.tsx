import { resume } from "@/lib/profile";
import { ArrowUpRight, Download } from "lucide-react";
import SectionTitle from "./SectionTitle";

const roles = [
  {
    title: "Executive Member",
    organization: "AWS Cloud Club, SoIT RGPV",
    dates: "2026 – Present",
    detail: "I organize workshops on AWS services, cloud deployment, and DevOps.",
  },
  {
    title: "Growth & Engagement Manager",
    organization: "E-Cell RGPV",
    dates: "2025 – Present",
    detail: "I coordinate teams and participant outreach for Imprenditore, our entrepreneurship event.",
  },
  {
    title: "Full Stack Developer Intern",
    organization: "BlueStock Fintech",
    dates: "Aug – Nov 2025",
    detail: "I built React interfaces, connected them to Node.js and MongoDB, and secured REST endpoints with JWT authentication.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="wrap section split">
      <SectionTitle accent="worked">Where I’ve</SectionTitle>
      <div className="resume-links">
        <a className="button" href={resume} target="_blank" rel="noopener noreferrer">View my resume <ArrowUpRight size={17} /></a>
        <a href={resume} download className="glass"><Download size={16} /> PDF</a>
      </div>
      <div className="roles">
        {roles.map(({ title, organization, dates, detail }) => (
          <article key={organization}>
            <div>
              <h3>{title}</h3>
              <span>{dates}</span>
            </div>
            <h4>{organization}</h4>
            <p>{detail}</p>
          </article>
        ))}
        <h3>Achievements</h3>
        <ul>
          <li>Microsoft Certified Azure Fundamentals (AZ-900)</li>
          <li>Third place at Fibohack 1.0, 2025</li>
          <li>300+ data structures and algorithms problems solved on LeetCode</li>
        </ul>
      </div>
    </section>
  );
}
