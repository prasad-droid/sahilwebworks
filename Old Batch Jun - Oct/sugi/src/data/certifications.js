// Certification / registration agency logos.
// - Homepage slider: shows authority `logo` only (no certificate scan).
// - Certifications page: shows actual certificate `image` + download.

const ASSETS = import.meta.glob("../assets/certifications/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

const LOGOS = import.meta.glob("../assets/certifications/logos/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

function findAsset(source, name) {
  const key = Object.keys(source).find(
    (k) => k.split("/").pop().toLowerCase() === name.toLowerCase()
  );
  return key ? source[key] : null;
}

const logo = (name) => findAsset(LOGOS, name) || findAsset(ASSETS, name);
const cert = (name) => findAsset(ASSETS, name);

export const CERTIFICATIONS = [
  {
    name: "APEDA",
    description:
      "Agricultural & Processed Food Products Export Development Authority, Ministry of Commerce & Industry, Government of India",
    logo: logo("apeda logo.png") || logo("apeda.png"),
    image: cert("apeda.png"),
    file: "certificates/apeda.pdf",
    downloadName: "APEDA Certificate.pdf",
  },
  {
    name: "Spices Board India",
    description:
      "Spices Board India, Ministry of Commerce & Industry, Government of India",
    logo: logo("spices-board-logo.png") || cert("spices-board-india.jpg"),
    image: cert("spices-board-india.jpg"),
    file: "certificates/spices-board-india.pdf",
    downloadName: "Spices Board India Certificate.pdf",
  },
  {
    name: "FSSAI",
    description: "Food Safety and Standards Authority of India",
    logo: logo("fssai logo.jpeg") || logo("fssai.png"),
    image: cert("fssai.png"),
    file: "certificates/fssai.pdf",
    downloadName: "FSSAI Certificate.pdf",
  },
  {
    name: "Certificate of Incorporation",
    description:
      "Company registration certificate issued by the Registrar of Companies, India",
    logo: logo("incorporation logo.jpeg") || logo("incorporation logo.png") || logo("mca-logo.png"),
    image: cert("incorporation.jpeg"),
    file: "certificates/incorporation.pdf",
    downloadName: "Certificate of Incorporation.pdf",
  },
  {
    name: "GST Certificate",
    description: "Goods and Services Tax (GST) registration certificate",
    logo: logo("gst logo.jpeg") || logo("gst-logo.png"),
    image: cert("GST.jpeg"),
    file: "certificates/gst.pdf",
    downloadName: "GST Certificate.pdf",
  },
  {
    name: "Importer Exporter Code (IEC)",
    description:
      "Importer Exporter Code issued by the Directorate General of Foreign Trade",
    logo: logo("iec logo.jpeg") || logo("iec-logo.png"),
    image: cert("importExportCode.jpeg"),
    file: "certificates/importer-exporter-code.pdf",
    downloadName: "Importer Exporter Code (IEC).pdf",
  },
].filter((c) => c.image || c.logo);
