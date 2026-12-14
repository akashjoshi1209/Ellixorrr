"use client";

import Link from "next/link";

type LinkItem = [string, string];
type Group = [string, LinkItem[]];

const groups: Group[] = [
  [
    "Resources",
    [
      ["Services", "/en/services"],
      ["About", "/en/about"],
      ["Work", "/en/work"],
      ["Contact", "/en/contact"],
    ],
  ],
  [
    "Company",
    [
      ["Privacy Policy", "/en/privacy"],
      ["Terms of Service", "/en/terms"],
    ],
  ],
  [
    "Connect",
    [
      ["GitHub", "https://github.com/ellixorrr"],
      ["X / Twitter", "https://x.com/ellixorrr"],
      ["LinkedIn", "https://linkedin.com/company/ellixorrr"],
    ],
  ],
];

const externalLinks = [
  "GitHub",
  "X / Twitter",
  "LinkedIn",
];

function FooterLink({ label, url }: { label: string; url: string }) {
  const isExternal = externalLinks.includes(label);
  if (isExternal) {
    return (
      <a
        className="footer-link"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    );
  }
  return (
    <a href={url} className="footer-link">
      {label}
    </a>
  );
}

export default function App() {
  return (
    <main>
      <footer className="footer-new">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-brand">
              <img
                src="/brand/ellixorrr-logo.png"
                className="footer-logo"
                alt="ELLIXORRR"
                draggable={false}
                width={1168}
                height={1347}
              />
            </div>
          </div>
          <nav className="footer-columns" aria-label="Footer">
            {groups.map(([title, links]) => (
              <div className="footer-column" key={title}>
                <h3>{title}</h3>
                {links.map(([label, url]) => (
                  <FooterLink key={label} label={label} url={url} />
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <div className="footer-brand-center">
            <span className="footer-brand-text">ELLIXORRR</span>
            <div className="footer-copyright">© ELLIXORRR 2026</div>
          </div>
        </div>
      </footer>
    </main>
  );
}