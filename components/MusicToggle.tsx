"use client";

export function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button className="music" onClick={onToggle} aria-label={playing ? "Matikan musik" : "Putar musik"}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path className="line" d="M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3M19 16a3 3 0 1 1-3-3" />
        {!playing && <path className="line" d="M3 3l18 18" />}
      </svg>
    </button>
  );
}