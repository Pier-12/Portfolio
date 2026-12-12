"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { cvCommon, cvContent, type CvEntry, type CvText } from "@/data/cv";
import { useLang, useT } from "@/lib/useLang";

// A4 = 595.2756pt x 841.8898pt = 793.7px x 1122.5px
const SHEET_W = 793.7;
const SHEET_H = 1122.5;

const css = `
.cv-sheet{position:relative;width:595.2756pt;height:841.8898pt;background:#fff;overflow:hidden;color:#1c1c1c;font-family:var(--cv-body,'Montserrat'),sans-serif;font-size:10.125pt;line-height:14.2pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv-sheet *{box-sizing:border-box;margin:0;padding:0}
.cv-display{font-family:var(--cv-display,'Questrial'),sans-serif}
.cv-side{position:absolute;left:0;top:0;width:187.5pt;height:100%;background:#1c1c1c;color:#e8e8e8}
.cv-stitle{position:absolute;left:0;width:187.5pt;text-align:center;font-size:12.8pt;line-height:1;letter-spacing:.35em;color:#f2f2f2;text-transform:uppercase;white-space:nowrap;font-weight:400;transform:translateY(.5pt)}
.cv-sbar{position:absolute;left:72.8pt;width:42pt;height:3pt;background:#b5b5b5}
.cv-photo{position:absolute;left:23.9pt;top:15.8pt;width:138.7pt;height:177.9pt;overflow:hidden}
.cv-photo img{display:block;width:138.7pt;height:208.2pt;margin-top:-15.2pt;max-width:none}
.cv-profile{position:absolute;left:10pt;width:166pt;font-size:10pt;line-height:15pt;text-align:justify;color:#e8e8e8}
.cv-row{position:absolute;display:flex;align-items:flex-start;white-space:nowrap;color:#e8e8e8}
.cv-row svg{position:absolute;left:-18.5pt;width:10pt;height:10pt;stroke:#e8e8e8;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cv-row u{text-decoration:underline;text-underline-offset:1.5pt}
.cv-row a{color:inherit}
.cv-lang{position:absolute;left:0;width:187.5pt;text-align:center;font-size:12.1pt;line-height:16pt;color:#e8e8e8}
.cv-lang b{font-weight:600;color:#fff}
.cv-skill{position:absolute;left:28.5pt;white-space:nowrap;color:#e8e8e8}
.cv-skill i{position:absolute;left:-12pt;top:5.4pt;width:4.5pt;height:4.5pt;border-radius:50%;background:#e8e8e8}
.cv-name{position:absolute;left:214.5pt;font-size:31.5pt;line-height:1;color:#333;white-space:nowrap;font-weight:400}
.cv-sub{position:absolute;left:214.5pt;font-size:11.2pt;line-height:1;letter-spacing:.34em;color:#333;white-space:nowrap;text-transform:uppercase;font-weight:400;transform:translateY(.5pt)}
.cv-h2{position:absolute;left:214.5pt;font-size:12.8pt;line-height:1;letter-spacing:.35em;color:#333;white-space:nowrap;text-transform:uppercase;font-weight:400}
.cv-mbar{position:absolute;left:214.5pt;width:45pt;height:3pt;background:#b5b5b5}
.cv-col{position:absolute;left:214.5pt;width:354.5pt}
.cv-entry{position:relative;margin-top:18.5pt}
.cv-entry:first-child{margin-top:0}
.cv-et{position:relative;font-weight:700;color:#333}
.cv-ep{margin-top:1.5pt;color:#1c1c1c}
.cv-ul{list-style:none;margin-top:5.9pt}
.cv-ul li{position:relative;padding-left:13.5pt;padding-right:3pt}
.cv-ul li::before{content:"";position:absolute;left:2.3pt;top:5.1pt;width:3pt;height:3pt;border-radius:50%;background:#1c1c1c}
.cv-para{text-align:justify;color:#1c1c1c}

@media print{
  @page{size:A4;margin:0}
  html,body{background:#fff !important}
  body > .fixed, header, .no-print{display:none !important}
  .cv-page{padding:0 !important;min-height:0 !important}
  .cv-scale{width:auto !important;height:auto !important;margin:0 !important}
  .cv-scale-inner{transform:none !important}
  .cv-sheet{margin:0 !important;box-shadow:none !important;border-radius:0 !important}
}
`;

const ICONS: Record<string, React.ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  car: (
    <>
      <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
      <path d="M7 14h.01" />
      <path d="M17 14h.01" />
      <rect width="18" height="8" x="3" y="10" rx="2" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const at = (top: number): CSSProperties => ({ top: `${top}pt` });

function Entries({ items }: { items: (CvEntry | CvText)[] }) {
  return (
    <>
      {items.map((it, i) => {
        const gap =
          it.gap !== undefined && i > 0
            ? { marginTop: `${it.gap}pt` }
            : undefined;
        if ("text" in it) {
          return (
            <p key={i} className="cv-entry cv-para" style={gap}>
              {it.text}
            </p>
          );
        }
        return (
          <div key={it.title} className="cv-entry" style={gap}>
            <div
              className="cv-et"
              style={
                it.titleLineHeight
                  ? { lineHeight: `${it.titleLineHeight}pt` }
                  : undefined
              }
            >
              {it.title}
            </div>
            <div
              className="cv-ep"
              style={it.metaGap ? { marginTop: `${it.metaGap}pt` } : undefined}
            >
              {it.meta}
            </div>
            {it.bullets && (
              <ul className="cv-ul">
                {it.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </>
  );
}

export default function CvView() {
  const [photoOk, setPhotoOk] = useState(true);
  const [scale, setScale] = useState(1);
  const lang = useLang();
  const t = useT();
  const cv = cvContent[lang];
  const c = cvCommon;

  useEffect(() => {
    const update = () =>
      setScale(Math.min(1, (window.innerWidth - 32) / SHEET_W));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <main className="cv-page min-h-screen px-4 pb-20 pt-24">
      <style>{css}</style>

      <div
        className="no-print mx-auto mb-6 flex items-center justify-between gap-3"
        style={{ maxWidth: SHEET_W * scale }}
      >
        <Link
          href="/"
          className="text-sm text-white/70 transition hover:text-white"
        >
          {t.cvPage.back}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-[#0b0f1a] transition hover:brightness-110"
        >
          {t.cvPage.download}
        </button>
      </div>

      <div
        className="cv-scale mx-auto shadow-2xl"
        style={{ width: SHEET_W * scale, height: SHEET_H * scale }}
      >
        <div
          className="cv-scale-inner"
          style={{
            width: SHEET_W,
            height: SHEET_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <div className="cv-sheet">
            {/* ---------- Colonne gauche ---------- */}
            <div className="cv-side" />

            {photoOk && (
              <div className="cv-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.photo}
                  alt={c.name}
                  onError={() => setPhotoOk(false)}
                />
              </div>
            )}

            <div className="cv-display cv-stitle" style={at(222.7)}>
              {cv.sections.profile}
            </div>
            <i className="cv-sbar" style={at(244.6)} />
            <p className="cv-profile" style={at(257.2)}>
              {cv.profile}
            </p>

            <div className="cv-display cv-stitle" style={at(372.2)}>
              {cv.sections.contact}
            </div>
            <i className="cv-sbar" style={at(394.1)} />
            {c.phone && (
              <div className="cv-row" style={{ ...at(416.9), left: "33.2pt" }}>
                <Icon name="phone" />
                {c.phone}
              </div>
            )}
            <div className="cv-row" style={{ ...at(445.2), left: "33.2pt" }}>
              <Icon name="mail" />
              {c.email}
            </div>
            <div className="cv-row" style={{ ...at(473.6), left: "36pt" }}>
              <Icon name="linkedin" />
              <span>
                <a href={c.linkedin} target="_blank" rel="noreferrer">
                  <u>Pierre Peschard</u>
                </a>{" "}
                (LinkedIn)
              </span>
            </div>
            <div className="cv-row" style={{ ...at(499.8), left: "36pt" }}>
              <Icon name="user" />
              <span>
                <a href={c.github} target="_blank" rel="noreferrer">
                  <u>Pierre Peschard</u>
                </a>{" "}
                (github)
              </span>
            </div>
            <div className="cv-row" style={{ ...at(525.2), left: "36pt" }}>
              <Icon name="car" />
              {cv.permis}
            </div>
            <div className="cv-row" style={{ ...at(552.9), left: "36pt" }}>
              <Icon name="pin" />
              {c.location}
            </div>

            <div className="cv-display cv-stitle" style={at(582.6)}>
              {cv.sections.languages}
            </div>
            <i className="cv-sbar" style={at(604.4)} />
            <p className="cv-lang" style={at(632.4)}>
              <b>{cv.language.name}</b> : {cv.language.level}
            </p>

            <div className="cv-display cv-stitle" style={at(667.1)}>
              {cv.sections.skills}
            </div>
            <i className="cv-sbar" style={at(689)} />
            {cv.skills.map((s, i) => (
              <div key={s} className="cv-skill" style={at(705.7 + i * 20.65)}>
                <i />
                {s}
              </div>
            ))}

            {/* ---------- Colonne droite ---------- */}
            <h1 className="cv-display cv-name" style={at(35.9)}>
              {c.name}
            </h1>
            <p className="cv-display cv-sub" style={at(76.4)}>
              {cv.title}
            </p>

            <h2 className="cv-display cv-h2" style={at(119.1)}>
              {cv.sections.education}
            </h2>
            <i className="cv-mbar" style={at(138)} />
            <div className="cv-col" style={at(158.3)}>
              <Entries items={cv.education} />
            </div>

            <h2 className="cv-display cv-h2" style={at(366.7)}>
              {cv.sections.experience}
            </h2>
            <i className="cv-mbar" style={at(385.6)} />
            <div className="cv-col" style={at(406.4)}>
              <Entries items={cv.experience} />
            </div>
          </div>
        </div>
      </div>

      <p className="no-print mx-auto mt-4 max-w-[210mm] text-center text-xs text-white/40">
        {t.cvPage.tip}
      </p>
    </main>
  );
}
