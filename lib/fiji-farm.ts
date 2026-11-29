/** Photos and the farm clip on /our-story. Alt text describes what is in the frame. */

const SITE = "https://baykava.com";

export type FarmImage = {
  src: string;
  width: number;
  height: number;
  name: string;
  alt: string;
  caption: string;
};

export const fijiFarmImages: FarmImage[] = [
  {
    src: "/images/fiji-kava-root-storehouse-sacks.jpg",
    width: 2000,
    height: 1500,
    name: "Sacks of whole dried kava root in the Fiji storehouse",
    alt: "A worker in an orange coat among stacked woven sacks of whole dried kava root in the family farm storehouse in Fiji.",
    caption: "Whole dried root in the family-farm storehouse, Fiji",
  },
  {
    src: "/images/fiji-kava-root-sack-stack.jpg",
    width: 2000,
    height: 1500,
    name: "Stacked sacks of whole dried kava root",
    alt: "A close stack of woven sacks of whole dried kava root in the Fiji family-farm storehouse.",
    caption: "Sacks of whole root stacked in the storehouse",
  },
  {
    src: "/images/fiji-kava-storehouse-sales-loft.jpg",
    width: 2000,
    height: 1500,
    name: "Sales loft of the Fiji kava storehouse",
    alt: "The sales loft of the Fiji family-farm storehouse, with a paper Sales sign above rows of woven sacks of whole dried kava root.",
    caption: "The sales loft, with sacked root set aside",
  },
  {
    src: "/images/fiji-dried-kava-roots.jpg",
    width: 1500,
    height: 2000,
    name: "Dried whole kava roots from Fiji",
    alt: "Close-up of dried whole kava roots from the family farm in Fiji.",
    caption: "Dried whole kava root from the family farm",
  },
];

export const fijiFarmVideo = {
  src: "/videos/fiji-family-farm-dried-kava-root.mp4",
  poster: "/images/fiji-family-farm-dried-kava-root-poster.jpg",
  width: 720,
  height: 1280,
  name: "Dried whole kava root on the family farm in Fiji",
  description:
    "On the family farm in Fiji, dried kava root is chopped on a wooden block beside a pile of whole root on a blue tarp. A bundle of that dried root is held up.",
  caption: "Dried whole root chopped on a block, then held up in a bundle",
  uploadDate: "2026-10-28",
  duration: "PT28S",
};

export function fijiFarmJsonLd() {
  const images = fijiFarmImages.map((image) => ({
    "@type": "ImageObject",
    name: image.name,
    description: image.alt,
    caption: image.caption,
    contentUrl: `${SITE}${image.src}`,
    width: image.width,
    height: image.height,
    encodingFormat: "image/jpeg",
    creditText: "Bay Kava",
    copyrightNotice: "Bay Kava",
    acquireLicensePage: `${SITE}/our-story`,
    creator: { "@type": "Organization", name: "Bay Kava", url: SITE },
  }));

  const video = {
    "@type": "VideoObject",
    name: fijiFarmVideo.name,
    description: fijiFarmVideo.description,
    thumbnailUrl: `${SITE}${fijiFarmVideo.poster}`,
    contentUrl: `${SITE}${fijiFarmVideo.src}`,
    uploadDate: fijiFarmVideo.uploadDate,
    duration: fijiFarmVideo.duration,
    width: fijiFarmVideo.width,
    height: fijiFarmVideo.height,
    creditText: "Bay Kava",
    copyrightNotice: "Bay Kava",
    publisher: { "@type": "Organization", name: "Bay Kava", url: SITE },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [...images, video],
  };
}
