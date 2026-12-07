/**
 * Central asset registry.
 *
 * Every image used on the website is declared here so the business owner can
 * swap in the official Goras Enterprises photography without touching component
 * code - just replace the file inside `public/images/` (or update the file name
 * below).
 */
const base = import.meta.env.BASE_URL;

const img = (fileName) => `${base}images/${fileName}`;

export const ASSETS = {
  hero: img('hero.jpg'),
  about: img('about.jpg'),
  cottonGreyFabric: img('cotton-grey-fabric.jpg'),
  terryTowels: img('terry-towels.jpg'),
  bedSheets: img('bed-sheets.jpg'),
  bedCovers: img('bed-covers.jpg'),
  qualityControl: img('quality-control.jpg'),
  ecoPackaging: img('eco-packaging.jpg'),
  ogCover: img('og-cover.jpg'),
};
