import { github, resume } from "@/lib/profile";
import { ArrowUpRight } from "lucide-react";

export default function Content() {
  return (
    <div id="content" className="about-links">
      <a href={resume} target="_blank" rel="noopener noreferrer">Read my resume <ArrowUpRight size={16} /></a>
      <a href={github} target="_blank" rel="noopener noreferrer">Explore my GitHub <ArrowUpRight size={16} /></a>
    </div>
  );
}
