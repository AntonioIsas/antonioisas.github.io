import { profile } from "@/lib/data";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-5xl text-center text-xs text-text-muted">
        &copy; <CurrentYear buildYear={new Date().getFullYear()} />{" "}
        {profile.shortName}. All rights reserved.
      </div>
    </footer>
  );
}
