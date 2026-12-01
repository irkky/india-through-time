"use client";

import { EnlargeImage, photoDescription } from "./exhibit-reading";
import Image from "next/image";
import { useId, useState } from "react";
import type { PrehistoryGalleryImage } from "@/types/prehistory-exhibit";

export function PrehistoryGallery({
  images,
  initialIndex = 0,
}: {
  readonly initialIndex?: number;
  readonly images: readonly PrehistoryGalleryImage[];
}) {
  const [selected, setSelected] = useState(initialIndex);
  const [failed, setFailed] = useState<string | null>(null);
  const id = useId();
  const item = images[selected];
  if (!item) return null;
  return (
    <section className="prehistory-gallery" aria-label="Image collection">
      {images.length > 1 && (
        <p className="gallery-count">
          Image {selected + 1} of {images.length}
        </p>
      )}
      <div className="gallery-layout" data-single={images.length === 1}>
        <figure id={id} className="gallery-selected">
          <div className="gallery-image-surface">
            {failed === item.src ? (
              <p>Image unavailable. Choose another image below.</p>
            ) : (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 760px) calc(100vw - 64px), (max-width: 1200px) 58vw, 720px"
                loading="lazy"
                unoptimized={item.src.toLowerCase().endsWith(".gif")}
                onError={() => setFailed(item.src)}
              />
            )}
          </div>
          <figcaption aria-live="polite" aria-atomic="true">
            <span className="gallery-category">{item.category}</span>
            <h4>{item.title}</h4>
            <p>{photoDescription(item)}</p>
            <small tabIndex={-1}>
              {item.credit ?? "Image credit pending verification"} ·{" "}
              {item.license ?? "Reuse terms pending verification"}
            </small>
            <div className="gallery-links">
              {failed !== item.src && <EnlargeImage item={item} />}
              {item.licenseUrl && (
                <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">
                  Image licence
                </a>
              )}
              <a href={item.src} target="_blank" rel="noopener noreferrer">
                Open full image ↗
              </a>
              {item.sourceUrl && (
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Original source ↗
                </a>
              )}
            </div>
          </figcaption>
        </figure>
        {images.length > 1 && (
          <div className="gallery-choices" role="group" aria-label="Choose an image">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                aria-pressed={selected === index}
                aria-controls={id}
                onClick={() => setSelected(index)}
              >
                <span className="gallery-thumbnail" aria-hidden="true">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 132px, 70px"
                    loading="lazy"
                    unoptimized={image.src.toLowerCase().endsWith(".gif")}
                  />
                </span>
                <span>
                  <small tabIndex={-1}>
                    {String(index + 1).padStart(2, "0")} · {image.category}
                  </small>
                  {image.title}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
