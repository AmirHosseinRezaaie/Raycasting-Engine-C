import Image from "next/image";
import { ArrowUpRight, Camera, Compass, Gamepad2, Keyboard, Map, Monitor, Save } from "lucide-react";
import type { Copy } from "@/lib/content";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export function RealGameShowcase({ copy }: { copy: Copy["lab"]["actualGame"] }) {
  const shots = [
    { src: "/images/engine-play-mode.png", alt: copy.play, title: copy.play, featured: true },
    { src: "/images/engine-map-editor.png", alt: copy.editor, title: copy.editor, featured: false },
    { src: "/images/engine-controls.png", alt: copy.help, title: copy.help, featured: false },
  ];

  return (
    <section className="real-game-showcase" aria-label={copy.title}>
      <div className="real-game-intro">
        <div>
          <span className="real-game-kicker"><span className="live-dot" />{copy.kicker}</span>
          <h3>{copy.title}</h3>
          <p>{copy.body}</p>
        </div>
        <span className="real-game-stamp"><Camera size={14} />{copy.capture}</span>
      </div>

      <div className="game-missions" aria-label={copy.missionsTitle}>
        <div className="game-missions-heading">
          <span>{copy.missionsEyebrow}</span>
          <h4>{copy.missionsTitle}</h4>
        </div>
        <div className="game-mission-grid">
          <article className="game-mission-card">
            <span className="game-mission-icon"><Compass size={18} /></span>
            <span className="game-mission-number">01 / EXPLORE</span>
            <strong>{copy.missions[0].title}</strong>
            <p>{copy.missions[0].body}</p>
          </article>
          <article className="game-mission-card">
            <span className="game-mission-icon"><Map size={18} /></span>
            <span className="game-mission-number">02 / CREATE</span>
            <strong>{copy.missions[1].title}</strong>
            <p>{copy.missions[1].body}</p>
          </article>
          <article className="game-mission-card">
            <span className="game-mission-icon"><Save size={18} /></span>
            <span className="game-mission-number">03 / KEEP</span>
            <strong>{copy.missions[2].title}</strong>
            <p>{copy.missions[2].body}</p>
          </article>
        </div>
      </div>

      <div className="real-game-gallery">
        {shots.map((shot, index) => (
          <figure className={`real-game-shot ${shot.featured ? "real-game-shot-featured" : ""}`} key={shot.src}>
            <div className="real-game-image-frame">
              <Image src={asset(shot.src)} alt={shot.alt} width={800} height={600} />
              <span className="real-game-image-index">0{index + 1}</span>
            </div>
            <figcaption>{shot.title}</figcaption>
          </figure>
        ))}
      </div>

      <div className="real-game-lower">
        <div className="real-game-controls">
          <div className="real-game-subheading"><Keyboard size={16} /><strong>{copy.controlsTitle}</strong></div>
          <ul>
            {copy.controls.map((control) => (
              <li key={control.key}><kbd>{control.key}</kbd><span>{control.action}</span></li>
            ))}
          </ul>
        </div>
        <div className="real-game-native-card">
          <span className="native-card-icon"><Monitor size={20} /></span>
          <div>
            <strong><Gamepad2 size={15} /> C99 + raylib</strong>
            <p>{copy.footnote}</p>
            <a href="https://github.com/AmirHosseinRezaaie/Raycasting-Engine-C" target="_blank" rel="noreferrer">
              {copy.sourceCta}<ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
