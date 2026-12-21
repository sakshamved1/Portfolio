import Image from "next/image";
import { socialUrls } from "@utils/constants";

const socialItems = [
  {
    href: socialUrls.email,
    label: "Email Saksham",
    tooltip: "Email",
    icon: "/images/icons/mail.svg",
    external: false,
  },
  {
    href: socialUrls.linkedin,
    label: "LinkedIn profile",
    tooltip: "LinkedIn",
    icon: "/images/icons/linkedin.svg",
    external: true,
  },
  {
    href: socialUrls.github,
    label: "GitHub profile",
    tooltip: "GitHub",
    icon: "/images/icons/github.svg",
    external: true,
  },
];

export default function SocialFixedBar() {
  return (
    <div className="fixed right-5 md:right-6 bottom-0 z-30 hidden lg:block">
      <div className="flex flex-col items-center">
        {socialItems.map((item) => (
          <a
            key={item.tooltip}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.tooltip}
            className="group relative my-2 rounded-lg p-1 transition-all hover:opacity-80 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/15 bg-black/90 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {item.tooltip}
            </span>
            <Image width={30} height={30} src={item.icon} alt="" className="w-6 md:w-7" />
          </a>
        ))}
        <div className="mt-2 h-20 w-px bg-slate-300 md:h-48" />
      </div>
    </div>
  );
}
