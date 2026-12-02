import linkedInLogo from "../../assets/linkedin-logo.svg";
import githubLogo from "../../assets/github-logo.svg";

type SocialProps = {
  className?: string;
};

const mySocials = [
  {
    title: "LinkedIn",
    icon: linkedInLogo,
    href: "https://www.linkedin.com/in/eslam-mohamed-radwan",
  },
  {
    title: "Github",
    icon: githubLogo,
    href: "https://github.com/EslamRadwan1",
  },
];

export default function Social({
  className = "flex items-center gap-2 pt-3",
}: SocialProps) {
  return (
    <div className={`${className}`}>
      {mySocials.map((social) => (
        <a
          key={social.title}
          href={social.href}
          title={social.title}
          target="_blank"
          className="block size-9 p-2.5 rounded-full transition-all duration-300 bg-[#c0cbca] hover:bg-accent"
        >
          <img src={social.icon} alt={social.title} className="shrink-0" />
        </a>
      ))}
    </div>
  );
}
