import { socials, waLink } from "@/data/profile";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  TiktokIcon,
  WhatsappIcon,
} from "./Icons";

const items = [
  { key: "whatsapp", label: "WhatsApp", href: waLink, Icon: WhatsappIcon },
  { key: "instagram", label: "Instagram", href: socials.instagram, Icon: InstagramIcon },
  { key: "tiktok", label: "TikTok", href: socials.tiktok, Icon: TiktokIcon },
  { key: "github", label: "GitHub", href: socials.github, Icon: GithubIcon },
  { key: "linkedin", label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon },
  {
    key: "email",
    label: "Email",
    href: socials.email ? `mailto:${socials.email}` : "",
    Icon: MailIcon,
  },
].filter((i) => i.href);

export const hasSocials = items.length > 0;

export default function SocialLinks({ className = "" }: { className?: string }) {
  if (!hasSocials) return null;
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {items.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-muted transition-colors hover:border-neon/60 hover:text-neon"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
