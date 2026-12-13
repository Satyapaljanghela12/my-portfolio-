import { ArrowUp } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { Replay } from "./Intro";
import Town from "./Town";

export default function Footer() {
  return (
    <footer>
      <Town />
      <div className="wrap footer">
        <p>© {new Date().getFullYear()} Satyapal Janghela</p>
        <Replay />
        <SocialLinks />
        <a href="#hero">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
