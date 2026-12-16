import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "./gallery-images";
import "./gallery.css";

export default function Gallery({ kind, locale }: { kind: string; locale: "zh" | "en" }) {
  const [selected, setSelected] = useState(0);
  const images = galleryImages[kind as keyof typeof galleryImages];
  const paired = kind === "style-reference";
  const en = locale === "en";
  return (
    <div className="term-gallery">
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
            <Image
              unoptimized
              width={1200}
              height={800}
              src={image.src}
              alt={en ? image.label_en : image.label}
              loading="lazy"
              decoding="async"
            />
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
