import DivisionLayout from "./DivisionLayout.jsx";
import { IMG } from "../images.js";

export default function EngineeringProducts() {
  return (
    <DivisionLayout
      id="engineering-products"
      eyebrow="Division 02"
      title="Engineering Products"
      image={IMG.engineering}
      imageAlt="Interior of a large industrial factory with machinery"
      intro="From industrial machinery to engineering components and tools, we coordinate enquiries for Indian engineering products. Share your requirement — the type of product, its purpose and the details that matter to you — and we will take the supplier coordination and business discussion forward from there."
      points={[
        "Industrial and engineering products across machinery, components and tools",
        "Requirement-based coordination with Indian manufacturers and suppliers",
        "Clear discussion of specifications before any commitment",
        "Support for buyers, distributors and project requirements"
      ]}
      note="Because engineering requirements vary widely, share as much detail as you can in your enquiry so the right suppliers can be coordinated."
      ctaLabel="Enquire About Engineering Products"
      rfqValue="Engineering Products"
      reverse
    />
  );
}
