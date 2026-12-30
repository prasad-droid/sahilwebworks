import DivisionLayout from "./DivisionLayout.jsx";
import { IMG } from "../images.js";

export default function AgriculturalProducts() {
  return (
    <DivisionLayout
      id="agricultural-products"
      eyebrow="Division 01"
      title="Agricultural Products"
      image={IMG.agriculture}
      imageAlt="Field of wheat with a blue sky in the background"
      intro="India's farms produce some of the most sought-after agricultural goods in the world. Through PATIL GROUP GLOBAL, buyers can enquire about Indian agricultural products across categories such as grains, pulses, spices, oilseeds and other agri-based produce — with details coordinated against your specific requirement."
      points={[
        "Grains, pulses, spices, oilseeds and agri-based produce",
        "Requirement shared first — product, grade and quantity discussed clearly",
        "Coordination with suppliers and producers in India",
        "Suitable for traders, distributors and food businesses abroad"
      ]}
      note="Exact availability and specifications are confirmed during your enquiry discussion — tell us what you are looking for and we will coordinate the details."
      ctaLabel="Enquire About Agricultural Products"
      rfqValue="Agricultural Products"
    />
  );
}
