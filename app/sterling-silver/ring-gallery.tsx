"use client";

import { useState } from "react";
import { rings } from "./rings";

const photos = {
  closeUp: { file: "close-up", label: "Close-up", alt: "shown up close on black velvet" },
  boxed: { file: "boxed", label: "In the box", alt: "in its open black velvet box" },
  original: { file: "original", label: "Original detail", alt: "in the original photograph" },
  profile: { file: "profile", label: "Side view", alt: "in profile" },
  studio: { file: "studio", label: "Studio rendering", alt: "in a studio rendering" },
  detail: { file: "detail", label: "Setting detail", alt: "with its setting shown in detail" },
};

function galleryViews(id: string, original: boolean) {
  if (rings.find(ring => ring.id === id)?.studioDetail) {
    return [{ ...photos.studio, file: "close-up" }, photos.detail];
  }
  if (id === "clear-trio") return [photos.closeUp, photos.profile, photos.studio];
  return original ? [photos.closeUp, photos.boxed, photos.original] : [photos.closeUp, photos.boxed];
}

export default function RingGallery({ id, name, original = false }: { id: string; name: string; original?: boolean }) {
  const [selected, setSelected] = useState(0);
  const views = galleryViews(id, original);
  const view = views[selected] ?? views[0];
  function photograph(file: string, alt: string, thumbnail = false) {
    const crop = file === "original";
    return <span className={crop ? "gallery-frame crop-original crop-" + id : "gallery-frame"}>
      <img width="1254" height="1254" loading={thumbnail ? "lazy" : "eager"} src={`/sterling-silver/${id}-${file}.webp`} alt={alt}/>
    </span>;
  }
  return <figure className="silver-gallery">
    {photograph(view.file, name + " " + view.alt)}
    <figcaption aria-label={`Photo views for ${name}`}>
      {views.map((option, index) => <button key={option.file} type="button" aria-pressed={view === option} onClick={() => setSelected(index)}>
        {photograph(option.file, "", true)}{option.label}
      </button>)}
    </figcaption>
  </figure>;
}
