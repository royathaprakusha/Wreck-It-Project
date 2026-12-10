import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label="Wreck It Project — beranda"
      className="inline-flex min-w-0 shrink items-center"
    >
      <Image
        src="/wreck-it-header-logo.png"
        alt="Wreck It Project"
        width={260}
        height={51}
        className="h-7 w-auto max-w-[175px] object-contain sm:h-10 sm:max-w-none lg:h-12"
        priority
      />
    </Link>
  );
};

export default Logo;
