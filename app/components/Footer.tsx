export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-5xl text-center text-xs text-text-muted">
        &copy; {new Date().getFullYear()} Antonio Isas. All rights reserved.
      </div>
    </footer>
  );
}
