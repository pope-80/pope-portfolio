export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-6 py-6 bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Pope. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
