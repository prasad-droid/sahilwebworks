import DivisionLayout from "./DivisionLayout.jsx";
import { IMG } from "../images.js";

export default function Handicrafts() {
  return (
    <DivisionLayout
      id="handicrafts"
      eyebrow="Division 03"
      title="Handicrafts"
      image={IMG.handicrafts}
      imageAlt="Person shaping clay on a spinning pottery wheel"
      intro="Handicraft is where India's artistry meets the world. We showcase and coordinate enquiries for Indian handicrafts — pottery, textiles, décor and traditional artisan-made pieces — each carrying generations of skill, made by hand and made to be treasured."
      points={[
        "Pottery, textiles, décor pieces and traditional artisan crafts",
        "Handmade character — no two pieces are exactly alike",
        "Enquiries welcome from retailers, décor businesses and gift buyers",
        "Product details and options discussed against your requirement"
      ]}
      note="Tell us the style, material or occasion you have in mind, and we will coordinate suitable handicraft options for discussion."
      ctaLabel="Explore Handicrafts"
      rfqValue="Handicrafts"
    />
  );
}
