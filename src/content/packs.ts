/** Real packs made in the SRL factory (pack shots copied from SRL Life). Labelled by format, not brand. */
export type Pack = { src: string; label: string; detail: string };

export const packs: Pack[] = [
  { src: "/packs/amisul.jpg", label: "Tablets", detail: "Blister + printed carton" },
  { src: "/packs/dycard-10x-tablet.jpg", label: "Premium carton", detail: "Drip-off UV, embossing, 320 gsm board" },
  { src: "/packs/cobard-spray.jpg", label: "Oral spray", detail: "Spray bottle + carton" },
  { src: "/packs/hepaboost-la.jpg", label: "Syrup", detail: "Bottle carton" },
  { src: "/packs/c-heptin.jpg", label: "Tablets", detail: "Blister strip + carton" },
  { src: "/packs/levoline-p-respules.jpg", label: "Respules", detail: "Foil pouch + carton" },
  { src: "/packs/baby-fit-oil.jpg", label: "Baby care", detail: "Oil bottle cartons" },
  { src: "/packs/rabibit-lsr-cap.jpg", label: "Oral suspension", detail: "Bottle + carton" },
];

export const packFormats = ["Alu-Alu & blister packs", "Strips", "PET & glass bottles", "Respules", "Oral sprays", "Softgels", "Sachets", "Mono cartons & shippers"];
