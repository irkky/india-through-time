import researchedMedia from "../../../docs/early-modern-researched-media-manifest.json";
import manifest from "../../../docs/early-modern-media-manifest.json";
import type { PrehistoryGalleryImage } from "@/types/prehistory-exhibit";

function museumImage(id: number, alt: string, context: string): PrehistoryGalleryImage {
  const item = manifest.find((image) => image.id === id);
  if (!item) throw new Error(`Missing early modern image metadata: ${id}`);
  return {
    src: `/assets/images/early-modern/${item.filename}`,
    title: item.title,
    alt,
    category: "Artefact",
    caption: `${item.date}. ${item.medium}. The Met, ${item.accession}. ${context} Reproduced without cropping.`,
    credit: `The Metropolitan Museum of Art; ${item.credit}`,
    sourceUrl: item.sourceUrl,
    license: "Public Domain / The Met Open Access (CC0)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  };
}

const originalGalleries: Readonly<Record<string, readonly PrehistoryGalleryImage[]>> = {
  "hamzanama-workshop": [
    museumImage(
      447743,
      "Painted manuscript folio with mounted figures and buildings in a densely coloured narrative scene",
      "Attributed to Kesav Das and Mah Muhammad. A literary episode, not a documentary view of Akbar’s capital.",
    ),
  ],
  "mansur-nilgai": [
    museumImage(
      451261,
      "A blue-grey male nilgai in profile against a pale ground, framed by gold floral scrollwork",
      "Mansur shows the slim legs, dark mane and distinctive whorl of hair at the base of the neck. The Met suggests he probably observed the animal in Jahangir’s zoological garden. Mir ‘Ali Haravi’s earlier calligraphy is on the recto of this same leaf.",
    ),
  ],
  "shah-jahan-court": [
    museumImage(
      451267,
      "Shah Jahan riding a decorated horse, holding a spear, with a halo behind his head",
      "Payag painted this portrait around 1630. A tiny signature on the tip of the bow confirms the attribution Shah Jahan wrote below the painting. Mir ‘Ali Haravi’s calligraphy on the other side dates to c. 1530–50. The Met, 55.121.10.21.",
    ),
  ],
  "kalamkari-cover": [
    museumImage(
      448212,
      "Rectangular red cotton cover patterned with trees, animals and figures in decorative compartments",
      "A seventeenth-century textile; the catalogue identifies mordant painting and resist dyeing.",
    ),
  ],
  "chand-bibi-memory": [
    museumImage(
      453975,
      "Chand Bibi on a white horse with attendants and birds in a green landscape",
      "Made c. 1700, long after the queen’s sixteenth-century defence of Ahmadnagar. A later remembered image, not an eyewitness siege portrait.",
    ),
  ],
};

/** Reuse an identified object only when its caption explains its relevance to each event. */
const reusedGalleries: Record<string, readonly PrehistoryGalleryImage[]> = {
  "textile-workshops": originalGalleries["kalamkari-cover"] ?? [],
  "chand-bibi-defence": originalGalleries["chand-bibi-memory"] ?? [],
};
const eventIds = new Set([
  ...Object.keys(originalGalleries),
  ...Object.keys(reusedGalleries),
  ...researchedMedia.flatMap((item) => item.eventIds),
]);
export const earlyModernGalleries: Readonly<Record<string, readonly PrehistoryGalleryImage[]>> =
  Object.fromEntries(
    [...eventIds].map((id) => [
      id,
      [
        ...(originalGalleries[id] ?? reusedGalleries[id] ?? []),
        ...researchedMedia
          .filter((item) => item.eventIds.includes(id))
          .map((item) => ({
            src: item.src,
            title: item.title,
            alt: item.alt,
            caption: item.caption,
            category: item.category as PrehistoryGalleryImage["category"],
            credit: item.credit,
            sourceUrl: item.sourceUrl,
            license: item.license,
            licenseUrl: item.licenseUrl,
          })),
      ],
    ]),
  );
