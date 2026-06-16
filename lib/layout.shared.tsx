import Image from "next/image";
import Link from "next/link";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { site } from "@/lib/site";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-wordmark-white.png"
            alt={site.name}
            width={663}
            height={140}
            className="h-6 w-auto"
          />
        </Link>
      ),
      url: "/docs",
    },
    links: [
      {
        text: "Home",
        url: "/",
        active: "none",
      },
      {
        text: "Bots",
        url: "/bots",
        active: "none",
      },
    ],
    themeSwitch: {
      enabled: false,
    },
  };
}
