import DivisionLayout from "./DivisionLayout.jsx";
import { IMG } from "../images.js";

export default function YogaWellness() {
  return (
    <DivisionLayout
      id="yoga-wellness"
      eyebrow="Division 04"
      title="Yoga & Wellness"
      image={IMG.yoga}
      imageAlt="Silhouette of a woman doing yoga"
      intro="India is the ancient home of yoga — a complete science of body, breath and mind. Our Yoga & Wellness division presents yoga and wellness services for individuals, studios and organisations, with the format and details of each service discussed openly against your needs."
      points={[
        "Yoga and wellness services for individuals and organisations",
        "Rooted in India's traditional yoga heritage",
        "Formats and details discussed clearly during enquiry",
        "Suitable for studios, retreats, workplaces and personal practice"
      ]}
      note="Share whether your interest is personal practice, a group session or an organisational wellness programme, and we will discuss how best to help."
      ctaLabel="Explore Wellness Services"
      rfqValue="Yoga & Wellness"
      reverse
    />
  );
}
