import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "./gallery-images";
import "./gallery.css";

// A golden spiral grows by phi every quarter turn. Trace it inward in image coordinates.
function goldenSpiral() {
  const phi = (1 + Math.sqrt(5)) / 2;
  return Array.from({ length: 241 }, (_, i) => {
    const angle = (i * Math.PI) / 36;
    const radius = 750 * Math.pow(phi, -i / 18);
    return (
      (i ? "L" : "M") +
      (768 + radius * Math.cos(angle + Math.PI)) +
      " " +
      (510 + radius * Math.sin(angle + Math.PI))
    );
  }).join(" ");
}
const overlays = {
  "rule-of-thirds": (
    <>
      <path d="M400 0V800 M800 0V800 M0 266.667H1200 M0 533.333H1200" />
      <circle cx="800" cy="533.333" r="17" />
    </>
  ),
  "golden-ratio": <path d={goldenSpiral()} />,
  "leading-lines": (
    <>
      <path
        strokeDasharray="16 12"
        d="M0 800L600 336L1200 800 M0 590L600 336L1200 590 M600 800V336"
      />
      <circle cx="600" cy="336" r="8" fill="white" />
    </>
  ),
};
export default function Gallery({ kind, locale }: { kind: string; locale: "zh" | "en" }) {
  const [selected, setSelected] = useState(0);
  const images = galleryImages[kind as keyof typeof galleryImages];
  const paired = kind === "style-reference";
  const en = locale === "en";
  const [visible, setVisible] = useState(true);
  const overlay = overlays[kind as keyof typeof overlays];
  return (
    <div className="term-gallery">
      {overlay && (
        <div className="gallery-switch">
          <button type="button" onClick={() => setVisible(!visible)}>
            {en ? (visible ? "Hide Guides" : "Show Guides") : visible ? "隐藏构图线" : "显示构图线"}
          </button>
        </div>
      )}
      {images.length > 1 && !paired && (
        <div className="gallery-switch">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.src}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {en ? image.label_en : image.label}
            </button>
          ))}
        </div>
      )}
      <div className="gallery-plates" aria-live="polite">
        {(paired ? images : [images[selected] ?? images[0]]).map((image) => (
          <figure key={image.src}>
            <div className="gallery-frame" data-composition={overlay ? kind : undefined}>
              <Image
                unoptimized
                width={1200}
                height={800}
                src={image.src}
                alt={en ? image.label_en : image.label}
                loading="lazy"
                decoding="async"
              />
              {overlay && visible && (
                <svg
                  className="gallery-guides"
                  viewBox="0 0 1200 800"
                  aria-hidden="true"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.8"
                >
                  {overlay}
                </svg>
              )}
            </div>
            <figcaption>
              {paired && <strong>{en ? image.label_en : image.label}</strong>}
              {en ? image.caption_en : image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
