"use client";

import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { COPYRIGHT_YEAR } from "@/config";
import { useEffect, useState } from "react";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface FooterContent {
  columns: {
    resources: {
      title: string;
      links: FooterLink[];
    };
    company: {
      title: string;
      links: FooterLink[];
    };
    connect: {
      title: string;
      links: FooterLink[];
    };
  };
  copyright: string;
}

interface SiteFooterProps {
  locale: string;
  dict: { footer: Record<string, string> };
}

export default function SiteFooter({ locale, dict }: SiteFooterProps) {
  const [footerContent, setFooterContent] = useState<FooterContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFooterContent = async () => {
      try {
        const response = await fetch('/api/content/footer');
        if (response.ok) {
          const data = await response.json();
          setFooterContent(data);
        } else {
          console.error('Failed to fetch footer content');
        }
      } catch (error) {
        console.error('Error fetching footer content:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFooterContent();
  }, []);

  // Fallback content if loading fails
  const fallbackColumns = {
    resources: {
      title: "Resources",
      links: [
        { label: "Services", href: "/services" },
        { label: "About", href: "/about" },
        { label: "Work", href: "/work" },
        { label: "Contact", href: "/contact" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
    connect: {
      title: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com/ellixorrr", external: true },
        { label: "X / Twitter", href: "https://x.com/ellixorrr", external: true },
        { label: "LinkedIn", href: "https://linkedin.com/company/ellixorrr", external: true },
      ],
    },
  };

  const columns = footerContent?.columns || fallbackColumns;
  const copyright = footerContent?.copyright || `© ${COPYRIGHT_YEAR} ELLIXORRR. All rights reserved.`;

  return (
    <footer className="bg-[#060b0c] text-[#dfdfdf] font-['Space_Grotesk_Variable'] isolation-isolate">
      <div className="max-w-[1176px] mx-auto px-[40px] box-border">
        {/* Upper footer — brand + 3 navigation columns in a single 4-column grid */}
        <div className="grid grid-cols-1 gap-[40px] py-[48px] lg:grid-cols-[150px_repeat(3,minmax(0,1fr))] lg:gap-[60px] lg:items-start">
          {/* Column 1: Brand emblem */}
          <div className="flex items-start justify-start">
            <LogoMark className="w-[100px] h-auto object-contain flex-shrink-0 sm:w-[120px] lg:w-[150px]" />
          </div>

          {/* Column 2: Resources */}
          <div className="flex flex-col items-start lg:(items-center text-center)">
            <h3 className="font-['Space_Grotesk_Variable'] text-[13px] font-semibold tracking-[0.18em] uppercase text-[#dfdfdf] mb-[20px] leading-[1.2] lg:text-center">
              {columns.resources.title}
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[14px] lg:items-center">
              {columns.resources.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="font-['Inter_Variable'] text-[14px] font-normal text-[#8c8c8c] transition-colors duration-150 whitespace-nowrap hover:text-[#f1f0eb]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col items-start lg:(items-center text-center)">
            <h3 className="font-['Space_Grotesk_Variable'] text-[13px] font-semibold tracking-[0.18em] uppercase text-[#dfdfdf] mb-[20px] leading-[1.2] lg:text-center">
              {columns.company.title}
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[14px] lg:items-center">
              {columns.company.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="font-['Inter_Variable'] text-[14px] font-normal text-[#8c8c8c] transition-colors duration-150 whitespace-nowrap hover:text-[#f1f0eb]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="flex flex-col items-start lg:(items-center text-center)">
            <h3 className="font-['Space_Grotesk_Variable'] text-[13px] font-semibold tracking-[0.18em] uppercase text-[#dfdfdf] mb-[20px] leading-[1.2] lg:text-center">
              {columns.connect.title}
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[14px] lg:items-center">
              {columns.connect.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-['Inter_Variable'] text-[14px] font-normal text-[#8c8c8c] transition-colors duration-150 whitespace-nowrap hover:text-[#f1f0eb]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={`/${locale}${link.href}`}
                      className="font-['Inter_Variable'] text-[14px] font-normal text-[#8c8c8c] transition-colors duration-150 whitespace-nowrap hover:text-[#f1f0eb]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Horizontal divider */}
        <hr className="w-full border-none border-t-[1px_solid_rgba(241,240,235,0.1)] m-0" aria-hidden="true" />

        {/* Lower footer — oversized wordmark + copyright */}
        <div className="pt-[60px] pb-[40px] px-[20px] text-center sm:(pt-[70px] pb-[40px]) lg:(pt-[90px] pb-[50px] px-[40px])">
          <div className="flex flex-col items-center gap-[20px] max-w-full">
            <span className="font-['Space_Grotesk_Variable'] text-[clamp(2.5rem,10vw,3.5rem)] font-bold tracking-[0.08em] uppercase text-[#f1f0eb] leading-[1] text-center whitespace-nowrap sm:text-[clamp(3rem,8vw,4.5rem)] lg:text-[clamp(2.75rem,7.5vw,6.75rem)]" aria-hidden="true">
              ELLIXORRR
            </span>
            <p className="font-['Inter_Variable'] text-[12px] font-normal text-[#8c8c8c] leading-[1.5] m-0">
              {copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}