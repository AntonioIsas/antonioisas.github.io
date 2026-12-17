import { profile } from "@/lib/data";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-5xl text-center text-xs text-text-muted">
        <p>
          &copy; <CurrentYear buildYear={new Date().getFullYear()} />{" "}
          {profile.shortName}. All rights reserved.
        </p>
        <p className="mt-2">
          Built with Next.js and TypeScript ·{" "}
          <a
            href={profile.siteSource}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-text"
          >
            source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
