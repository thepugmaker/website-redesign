'use client';

import { useState } from 'react';

type photo = { src: string; alt: string };

export default function pancake({
  photos,
  title = 'Pancake Photos',
}: {
  photos: photo[];
  title?: string;
}) {
  const [active, setActive] = useState(0);

  if (photos.length === 0) return null;

  const current = photos[active]; 
  const go = (step: number) =>
    setActive((i) => (i + step + photos.length) % photos.length);

  return (
    <section className="relative mx-auto mt-4 w-full max-w-xl overflow-hidden rounded-2xl border border-violet-300/15 bg-white/[0.04] font-mono text-white">
      <div
        aria-hidden="true"
        className="h-2 bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500"
      />

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-bold">{title}</h2>
          <span className="text-xs font-medium text-white/50">
            {active + 1} / {photos.length}
          </span>
        </div>

        <div className="group relative mt-4 overflow-hidden rounded-xl border border-violet-300/20 bg-black/30">
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="aspect-[4/3] w-full object-cover"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg font-bold text-white transition-colors hover:bg-gradient-to-br hover:from-violet-500 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                &lsaquo;
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg font-bold text-white transition-colors hover:bg-gradient-to-br hover:from-violet-500 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                &rsaquo;
              </button>
            </>
          )}
        </div>

        {photos.length > 1 && (
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {photos.map((photo, i) => (
              <li key={photo.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={i === active}
                  className={`block overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                    i === active
                      ? 'border-violet-400'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt=""
                    className="h-14 w-14 object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}