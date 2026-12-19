"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Activity, Check,
  Compass, Cpu, Globe2, Layers3, Moon,
  ScanLine, Sun, Terminal,
} from "lucide-react";
import { content, type Language, type Theme } from "@/lib/content";
import { RaycastScene, type RenderSettings } from "@/components/raycast-scene";
import { CreatorSection } from "@/components/creator-section";
import { RealGameShowcase } from "@/components/real-game-showcase";
import { LiveCGame } from "@/components/live-c-game";

const defaultSettings: RenderSettings = { fov: 68, rays: 160, speed: 1.15, shading: true, minimap: true };

export function Showcase() {
  const [language, setLanguage] = useState<Language>("fa");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeStage, setActiveStage] = useState(0);
  const settings = defaultSettings;
  const copy = content[language];
  const isFa = language === "fa";
  const stageCount = copy.stages.length;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isFa ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
  }, [language, isFa, theme]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("raycast-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      const frame = window.requestAnimationFrame(() => setTheme(savedTheme));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const changeTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      window.localStorage.setItem("raycast-theme", next);
      return next;
    });
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stage-index]"));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveStage(Number((visible.target as HTMLElement).dataset.stageIndex ?? 0));
    }, { rootMargin: "-34% 0px -42% 0px", threshold: [0.05, 0.2, 0.45, 0.7] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItems = useMemo(() => [
    { label: copy.nav[0], href: "#stage-0" },
    ...copy.stages.map((stage, index) => ({ label: copy.nav[index + 1], href: `#${stage.id}` })),
    { label: copy.nav[6], href: "#creator" },
  ], [copy]);

  const activeStageNumber = Math.max(1, Math.min(stageCount, activeStage));

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand-lockup" href="#stage-0" aria-label="Raycasting Engine home">
          <span className="brand-mark"><ScanLine size={21} strokeWidth={2.2} /></span>
          <span className="brand-name">RAY<span>CAST</span><small>ENGINE / C</small></span>
        </a>

        <nav className="top-nav" aria-label={isFa ? "بخش‌های صفحه" : "Page sections"}>
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} className={activeStage === index ? "active" : ""}>
              <span>{item.label}</span>
              {activeStage === index && <i />}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="icon-button language-button" onClick={() => setLanguage(isFa ? "en" : "fa")} aria-label="Switch language">
            <Globe2 size={16} /><span>{copy.language}</span>
          </button>
          <button className={`icon-button theme-button ${theme}`} onClick={changeTheme} aria-label={theme === "dark" ? copy.ui.themeLight : copy.ui.themeDark}>
            <span className="theme-icon-sun"><Sun size={17} /></span>
            <span className="theme-icon-moon"><Moon size={17} /></span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="stage-0" data-stage-index="0">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-dot" />{copy.heroKicker}</div>
            <h1>{copy.heroTitle}</h1>
            <p className="hero-description">{copy.heroBody}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#stage-1">{copy.explore}<ArrowDown size={17} /></a>
              <a className="text-link" href="https://github.com/AmirHosseinRezaaie/Raycasting-Engine-C" target="_blank" rel="noreferrer">{copy.source}<ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-specs">
              <div><strong> C99 </strong><span>{copy.ui.c99}</span></div>
              <div><strong>24×24</strong><span>{isFa ? "نقشه‌ی جهان" : "world grid"}</span></div>
              <div><strong>DDA</strong><span>{isFa ? "الگوریتم پیمایش" : "ray traversal"}</span></div>
            </div>
            <a href="#stage-1" className="scroll-cue"><span className="scroll-cue-line" />{copy.scroll}</a>
          </div>

          <div className="hero-visual">
            <div className="visual-topline">
              <span><i className="live-dot" />{copy.ui.live}</span>
              <span>WORLD_001 <b>● ● ●</b></span>
            </div>
            <div className="hero-scene-frame">
              <RaycastScene stage={0} theme={theme} settings={settings} />
              <div className="scene-corner scene-corner-tl" />
              <div className="scene-corner scene-corner-br" />
              <div className="scene-overlay-tag"><Compass size={14} />{isFa ? "نقطه‌ی شروع بازیکن" : "PLAYER SPAWN POINT"}</div>
              <div className="scene-coordinate">X 22.00<br />Y 12.00</div>
            </div>
            <div className="visual-bottomline">
              <span>{isFa ? "جهان دوبعدی" : "2D WORLD"}</span>
              <span className="visual-bottom-value">24 × 24 <i /></span>
            </div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
          </div>
          <div className="hero-index">01 <span>/</span> 06</div>
        </section>

        <section className="story-section" aria-label={isFa ? "مراحل ساخت موتور" : "Engine development stages"}>
          <div className="story-copy-column">
            {copy.stages.map((stage, index) => (
              <article className={`story-step ${activeStage === index + 1 ? "is-active" : ""}`} id={stage.id} data-stage-index={index + 1} key={stage.id}>
                <div className="step-heading-row">
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="step-kicker">{stage.eyebrow}</span>
                </div>
                <h2>{stage.title}</h2>
                <p className="step-body">{stage.body}</p>
                <ul className="step-points">
                  {stage.bullets.map((bullet) => <li key={bullet}><span><Check size={13} /></span>{bullet}</li>)}
                </ul>

                {index === 4 && (
                  <LiveCGame language={language} />
                )}

                {index === 4 && <RealGameShowcase copy={copy.lab.actualGame} />}

                <div className="step-footnote"><span className="footnote-line" />{stage.visual}</div>
              </article>
            ))}
          </div>

          <aside className="story-visual-column">
            <div className="sticky-visual">
              <div className="sticky-visual-head">
                <div><span className="live-dot" />{copy.ui.online}</div>
                <span>{copy.ui.stage} {String(activeStageNumber).padStart(2, "0")} {copy.ui.of} 05</span>
              </div>
              <div className="sticky-scene">
                <RaycastScene stage={activeStageNumber} theme={theme} settings={settings} interactive={activeStageNumber === 5} />
                <div className="scene-top-left"><span className="scene-pulse" />{copy.stages[activeStageNumber - 1].nav}</div>
                <div className="scene-bottom-left">{activeStageNumber < 3 ? "GRID / DDA PREVIEW" : "RAYCAST / PERSPECTIVE VIEW"}</div>
                <div className="scene-frame-counter">0{activeStageNumber}<span>—</span>05</div>
              </div>
              <div className="sticky-visual-caption">
                <div className="caption-icon"><Layers3 size={17} /></div>
                <div><strong>{copy.stages[activeStageNumber - 1].visual}</strong><span>{activeStageNumber === 5 ? copy.lab.controls : isFa ? "با اسکرول، نمای موتور با مرحله‌ی فعال هماهنگ می‌شود." : "The engine view follows the active chapter as you scroll."}</span></div>
              </div>
              <div className="stage-progress"><span style={{ width: `${(activeStageNumber / stageCount) * 100}%` }} /></div>
              <div className="sticky-visual-footer"><span><Cpu size={13} />{copy.ui.c99}</span><span><Terminal size={13} />{copy.ui.raylib}</span><span><Activity size={13} />60 FPS TARGET</span></div>
            </div>
          </aside>
        </section>

        <CreatorSection copy={copy.creator} language={language} />
      </main>
      <div className="scroll-progress" aria-hidden="true"><span style={{ height: `${Math.min(100, (activeStage / 6) * 100)}%` }} /></div>
    </div>
  );
}
