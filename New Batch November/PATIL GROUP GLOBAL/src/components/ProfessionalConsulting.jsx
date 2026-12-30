import DivisionLayout from "./DivisionLayout.jsx";
import { IMG } from "../images.js";

export default function ProfessionalConsulting() {
  return (
    <DivisionLayout
      id="professional-consulting"
      eyebrow="Division 05"
      title="Professional Consulting"
      image={IMG.consulting}
      imageAlt="Consultant standing and presenting to colleagues seated at a table with laptops"
      intro="Sound decisions need clear thinking. Our Professional Consulting division offers consulting support for business and trade-related requirements — helping you structure your requirement, evaluate options and move discussions forward with clarity and confidence."
      points={[
        "Consulting support for business and trade requirements",
        "Help structuring enquiries and evaluating supplier discussions",
        "Clear, honest guidance on next steps",
        "Accessible to businesses in India and abroad"
      ]}
      note="Describe the decision or requirement you are working on — the more context you share, the more useful the discussion can be."
      ctaLabel="Enquire About Consulting"
      rfqValue="Professional Consulting"
    />
  );
}
