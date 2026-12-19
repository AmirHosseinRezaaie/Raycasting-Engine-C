import { ArrowUpRight, Gamepad2, Maximize2 } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function LiveCGame({ language }: { language: "fa" | "en" }) {
  const fa = language === "fa";
  return (
    <section className="live-c-game" aria-labelledby="live-c-game-title">
      <div className="live-c-game-heading">
        <div>
          <span className="live-c-game-kicker"><i />{fa ? "اجرای واقعی / WebAssembly" : "NATIVE C / WEBASSEMBLY"}</span>
          <h3 id="live-c-game-title">{fa ? "خود بازی را همین‌جا اجرا کن." : "Play the actual C game. Right here."}</h3>
          <p>{fa ? "این نسخه از همان فایل‌های C پروژه و کتابخانه‌ی raylib کامپایل شده است؛ نه شبیه‌ساز TypeScript." : "Compiled from this repository's C source files and raylib — not the TypeScript preview."}</p>
        </div>
        <span className="live-c-game-chip"><Gamepad2 size={14} /> C99 + WASM</span>
      </div>
      <div className="live-c-game-frame-wrap">
        <iframe
          className="live-c-game-frame"
          src={`${basePath}/game/raycaster.html`}
          title={fa ? "بازی واقعی Raycasting با موتور C" : "Live Raycasting game powered by the C engine"}
          loading="lazy"
          allow="fullscreen; gamepad"
          allowFullScreen
        />
      </div>
      <div className="live-c-game-footer">
        <span>{fa ? "کامپیوتر: کلیک روی بازی برای کنترل صفحه‌کلید · موبایل: دکمه‌های لمسی زیر بازی" : "Desktop: click the game to focus keyboard · Mobile: use the touch pad below the game"}</span>
        <span className="live-c-game-keys"><kbd>W A S D</kbd> <kbd>← →</kbd> <kbd>M</kbd> <kbd>H</kbd></span>
      </div>
      <a className="live-c-game-open" href={`${basePath}/game/raycaster.html`} target="_blank" rel="noreferrer">
        {fa ? "باز کردن بازی در صفحه‌ی جدا" : "Open game in a separate tab"}<Maximize2 size={13} /><ArrowUpRight size={13} />
      </a>
    </section>
  );
}
