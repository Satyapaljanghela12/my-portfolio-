import { Mail } from "lucide-react";
import { email, github, linkedin } from "@/lib/profile";

export function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.11.79-.25.79-.56l-.01-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.04 1.77 2.72 1.26 3.39.96.1-.75.41-1.26.74-1.55-2.57-.29-5.28-1.29-5.28-5.74 0-1.27.46-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.19a11.22 11.22 0 0 1 5.81 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.78.12 3.08a4.47 4.47 0 0 1 1.19 3.12c0 4.46-2.71 5.44-5.29 5.73.42.36.79 1.07.79 2.15l-.01 3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
        <GitHubIcon size={22} />
      </a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.53-1.55-2.53-1.56 0-1.8 1.2-1.8 2.45V19h-3V9.5h2.88v1.3h.04a3.1 3.1 0 0 1 2.8-1.54c3 0 3.63 1.98 3.63 4.56V19Z" />
        </svg>
      </a>
      <a href={`mailto:${email}`} aria-label="Email Satyapal" title="Email">
        <Mail size={22} strokeWidth={2} />
      </a>
    </div>
  );
}
