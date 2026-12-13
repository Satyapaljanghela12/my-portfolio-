import { Braces, Cloud, Workflow } from "lucide-react";

const services = [
  { title: "Full stack development", icon: Braces, detail: "Responsive React interfaces, REST APIs, and real-time features built with Node.js." },
  { title: "Cloud deployment", icon: Cloud, detail: "Docker containers, automated builds, and deployments to cloud servers." },
  { title: "AI automation", icon: Workflow, detail: "AI assistants that edit code, route support tickets, and deliver weather reports." },
];

export default function Services() {
  return (
    <div id="services" className="services">
      {services.map(({ title, icon: Icon, detail }) => (
        <div key={title}>
          <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{detail}</p>
        </div>
      ))}
    </div>
  );
}
