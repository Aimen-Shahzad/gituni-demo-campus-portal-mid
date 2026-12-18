import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          CampusPortal
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-slate-900">
            Dashboard
          </Link>
          <Link href="/courses" className="hover:text-slate-900">
            Courses
          </Link>
          <Link href="/grades" className="hover:text-slate-900">
            Grades
          </Link>
          <Link href="/transcript" className="hover:text-slate-900">
            Transcript
          </Link>
        </div>
      </nav>
    </header>
  );
}
