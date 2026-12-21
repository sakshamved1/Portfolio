import Image from "next/image";
import { socialUrls } from "@utils/constants";

export default function SocialFixedBar() {
  return (
    <div className="fixed right-3 md:right-5 bottom-0 z-30 hidden lg:block">
      <div className="flex flex-col items-center">
        <a
          href={socialUrls.email}
          aria-label="Email Saksham"
          className="my-2 transition-all hover:opacity-60 hover:scale-90"
        >
          <Image width={30} height={30} src="/images/icons/mail.svg" alt="" className="w-6 md:w-8" />
        </a>
        <a
          href={socialUrls.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="my-2 transition-all hover:opacity-60 hover:scale-90"
        >
          <Image width={30} height={30} src="/images/icons/linkedin.svg" alt="" className="w-6 md:w-8" />
        </a>
        <a
          href={socialUrls.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="my-2 transition-all hover:opacity-60 hover:scale-90"
        >
          <Image width={30} height={30} src="/images/icons/github.svg" alt="" className="w-6 md:w-8" />
        </a>
        <div className="mt-2 h-20 w-px bg-slate-300 md:h-52" />
      </div>
    </div>
  );
}