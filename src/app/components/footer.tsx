export default function CommitCard({ commitMessage }: { commitMessage: string }) {
  return (
    <div className="relative mx-auto mt-1 w-full max-w-xl overflow-hidden rounded-2xl border border-violet-300/15 bg-white/[0.04] p-6 pl-8 font-mono">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-b from-violet-500 via-indigo-500 to-blue-500"
      />
      <h1 className="text-sm font-medium text-white/60">Most recent commit on main:</h1>
      <p className="mt-3 break-words rounded-xl border border-violet-300/20 bg-black/30 px-4 py-3 text-sm font-bold leading-relaxed text-white">
        {commitMessage}
      </p> 
      <a
        className="mt-4 block break-words rounded-xl border border-violet-300/20 bg-black/30 px-4 py-3 text-sm font-bold leading-relaxed text-white hover:text-blue-400 duration-200"
        target="_blank"
        href="https://github.com/thepugmaker/website-redesign"
      >
        © MrPugPug (thepugmaker) 2026 | MIT License
      </a>
    </div>
  );
}