import { useState } from 'react';
import { BadgeCheck, Factory, Layers, Package, Palette, PenTool, Ruler, Tag } from 'lucide-react';
import { waLink } from '../data/site';

const OPTIONS = [
  {
    id: 'sizes',
    title: 'Custom Sizes',
    description: 'Dimensions adjusted to your store fixtures, carrier requirements or gifting formats.',
    icon: Ruler,
  },
  {
    id: 'colours',
    title: 'Custom Colours',
    description: 'Shades matched to your brand palette or sourced from our cotton colour library.',
    icon: Palette,
  },
  {
    id: 'artwork',
    title: 'Artwork & Designs',
    description: 'Buyer artwork, patterns or illustrations adapted onto natural cotton surfaces.',
    icon: PenTool,
  },
  {
    id: 'branding',
    title: 'Logo & Brand Printing',
    description: 'Logo placement, strap branding and panel printing for retail-ready finished bags.',
    icon: Tag,
  },
  {
    id: 'handles',
    title: 'Handles & Finishes',
    description: 'Handle options, reinforced stitching and finishing choices for long-lasting use.',
    icon: Layers,
  },
  {
    id: 'packaging',
    title: 'Packaging',
    description: 'Protective, brand-aligned packaging coordinated for shipping and retail display.',
    icon: Package,
  },
];

export default function CustomizationSection() {
  const [option, setOption] = useState(OPTIONS[0].id);

  const active = OPTIONS.find((item) => item.id === option) ?? OPTIONS[0];

  return (
    <section id="customization" className="section section--white">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Customization</span>
          <h2>Made To Your Brand</h2>
          <p className="section-lead">
            Every buyer requirement starts with a conversation — from a single custom size or colour
            to a complete private-label collection with buyer artwork and branding.
          </p>
        </div>

        <div className="customization__grid">
          <div className="customization__options" data-reveal="left">
            {OPTIONS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === option;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`customize-option${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setOption(item.id)}
                >
                  <span className="customize-option__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="customize-option__text">
                    <span className="customize-option__title">{item.title}</span>
                    <span className="customize-option__desc">{item.description}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="customization__panel" data-reveal="right">
            <span className="customize-panel__eyebrow">Currently exploring</span>
            <h3 className="customize-panel__title">{active.title}</h3>
            <p className="customize-panel__desc">{active.description}</p>
            <ul className="customize-panel__list">
              <li>Requirement discussion with our product team</li>
              <li>Material and finish recommendations</li>
              <li>Quote and sample planning</li>
            </ul>
            <a className="btn btn--primary" href={waLink()} target="_blank" rel="noopener noreferrer">
              Start a Custom Order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
