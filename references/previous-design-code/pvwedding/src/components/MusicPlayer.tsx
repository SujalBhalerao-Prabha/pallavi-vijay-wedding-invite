import { useState } from "react";
import { TRACKS } from "@/data/config";
import { useI18n } from "@/i18n/I18nProvider";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";

const Icon = {
  prev: <path d="M6 5h2v14H6zm12 0v14l-9-7z" />,
  next: <path d="M16 5h2v14h-2zM6 5l9 7-9 7z" />,
  play: <path d="M7 4l12 8-12 8z" />,
  pause: <path d="M7 4h4v16H7zm6 0h4v16h-4z" />,
  mute: <path d="M4 9h4l5-4v14l-5-4H4zm13 .5l4 5m0-5l-4 5" />,
  sound: <path d="M4 9h4l5-4v14l-5-4H4z" />,
  note: <path d="M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
};

/**
 * Floating player. Nothing autoplays — the first sound only ever follows a
 * press. With no licensed audio configured the controls stay disabled and
 * say so, rather than showing a player that does nothing.
 */
export function MusicPlayer() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const m = useMusicPlayer(TRACKS);
  const empty = TRACKS.length === 0;

  return (
    <div className="music-dock">
      {open ? (
        <div className="m-panel">
          <div className="m-title">{m.current ? m.current.title : t("music.none")}</div>
          <div className="m-sub">{m.current?.artist ?? ""}</div>

          {!empty ? (
            <input
              className="m-search"
              type="search"
              value={m.query}
              placeholder={t("music.search")}
              aria-label={t("music.search")}
              onChange={(e) => m.setQuery(e.target.value)}
            />
          ) : null}

          <div
            className="m-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(m.progress * 100)}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              m.seek((e.clientX - r.left) / r.width);
            }}
          >
            <i style={{ width: `${m.progress * 100}%` }} />
          </div>

          <div className="m-row">
            <button type="button" onClick={m.prev} disabled={empty} aria-label="Previous">
              <svg viewBox="0 0 24 24">{Icon.prev}</svg>
            </button>
            <button
              type="button"
              onClick={m.toggle}
              disabled={empty}
              aria-label={m.playing ? "Pause" : "Play"}
            >
              <svg viewBox="0 0 24 24">{m.playing ? Icon.pause : Icon.play}</svg>
            </button>
            <button type="button" onClick={m.next} disabled={empty} aria-label="Next">
              <svg viewBox="0 0 24 24">{Icon.next}</svg>
            </button>
            <button
              type="button"
              onClick={() => m.setMuted(!m.muted)}
              disabled={empty}
              aria-label={m.muted ? "Unmute" : "Mute"}
            >
              <svg viewBox="0 0 24 24">{m.muted ? Icon.mute : Icon.sound}</svg>
            </button>
            <input
              className="m-vol"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={m.volume}
              disabled={empty}
              aria-label="Volume"
              onChange={(e) => {
                m.setVolume(Number(e.target.value));
                m.setMuted(false);
              }}
            />
          </div>

          {m.categories.length ? (
            <div className="m-cats">
              <button
                type="button"
                aria-pressed={m.category === ""}
                onClick={() => m.setCategory("")}
              >
                {t("music.all")}
              </button>
              {m.categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={m.category === c}
                  onClick={() => m.setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          ) : null}

          <div className="m-list">
            {m.tracks.map((track, i) => (
              <button
                key={`${track.title}-${i}`}
                type="button"
                aria-current={i === m.index}
                onClick={() => m.play(i)}
              >
                {track.title}
                {track.artist ? ` — ${track.artist}` : ""}
              </button>
            ))}
          </div>

          <p className="note">{empty ? t("music.hint") : m.error ? t("music.error") : ""}</p>
        </div>
      ) : null}

      <button
        type="button"
        className={`m-fab${m.playing ? " playing" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Music"
      >
        <svg viewBox="0 0 24 24">{Icon.note}</svg>
      </button>
    </div>
  );
}
