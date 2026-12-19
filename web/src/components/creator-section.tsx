import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight, Code2, Mail, ScanLine } from "lucide-react";
import type { Language, Copy } from "@/lib/content";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export function CreatorSection({ copy, language }: { copy: Copy["creator"]; language: Language }) {
  const isFa = language === "fa";
  return (
    <section className="creator-section" id="creator" data-stage-index="6">
      <div className="creator-grid">
        <div className="creator-photo-wrap">
          <div className="creator-photo-frame"><Image src={asset("/images/creator.webp")} alt="Amirhossein Rezaaie" width={420} height={420} className="creator-photo" /></div>
          <div className="creator-photo-caption"><span className="live-dot" />{copy.kicker}</div>
        </div>
        <div className="creator-copy">
          <span className="creator-kicker"><Code2 size={16} />{copy.kicker}</span>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
          <div className="creator-links">
            <a href="https://github.com/AmirHosseinRezaaie" target="_blank" rel="noreferrer"><Code2 size={17} />{copy.github}<ArrowUpRight size={14} /></a>
            <a href="https://amirhosseinrezaaie.github.io/CW_project_Resume-Web-Page/" target="_blank" rel="noreferrer"><ArrowUpRight size={16} />{copy.resume}</a>
          </div>
          <div className="contact-block">
            <span>{copy.contact}</span>
            <div className="social-links">
              <a href="https://t.me/amirhossein122333" target="_blank" rel="noreferrer" aria-label="Telegram"><Image src={asset("/images/telegram.png")} alt="" width={25} height={25} /></a>
              <a href="https://wa.me/qr/DXZSKFSOLGCMH1" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Image src={asset("/images/whatsapp.png")} alt="" width={25} height={25} /></a>
              <a href="https://eitaa.com/amirhossein122333" target="_blank" rel="noreferrer" aria-label="Eitaa"><Image src={asset("/images/eitaa.png")} alt="" width={25} height={25} /></a>
              <a href="https://instagram.com/amir_hosein122333" target="_blank" rel="noreferrer" aria-label="Instagram"><Image src={asset("/images/instagram.svg")} alt="" width={25} height={25} /></a>
              <a href="mailto:ah.rezaaie@gmail.com" aria-label="Email"><Mail size={21} /></a>
            </div>
            <a className="creator-email" href="mailto:ah.rezaaie@gmail.com">ah.rezaaie@gmail.com</a>
          </div>
        </div>
      </div>
      <footer className="site-footer">
        <a className="brand-lockup footer-brand" href="#stage-0"><span className="brand-mark"><ScanLine size={18} /></span><span className="brand-name">RAY<span>CAST</span><small>ENGINE / C</small></span></a>
        <p>{copy.footer}</p>
        <a href="#stage-0" className="back-to-top">{isFa ? "بازگشت به بالا" : "Back to top"}<ArrowUpLeft size={15} /></a>
      </footer>
    </section>
  );
}
