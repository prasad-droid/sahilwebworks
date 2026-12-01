// Certification / registration agency logos supplied in Homepage.docx.
// Additional logos can be dropped into src/assets/certifications/ and added
// to this array — the homepage slider and the Certifications page both
// read from it.
//
// `file` points at the downloadable document in public/certificates/.
// Official PDFs supplied with the certificates are stored there. The Spices
// Board India PDF is still a placeholder until the official document arrives.

const ASSETS = import.meta.glob("../assets/certifications/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

function asset(file) {
  const key = `../assets/certifications/${file}`;
  return ASSETS[key];
}

export const CERTIFICATIONS = [
  {
    name: "APEDA",
    description:
      "Agricultural & Processed Food Products Export Development Authority, Ministry of Commerce & Industry, Government of India",
    image: asset("apeda.png"),
    file: "certificates/apeda.pdf",
    downloadName: "APEDA Certificate.pdf",
  },
  {
    name: "Spices Board India",
    description:
      "Spices Board India, Ministry of Commerce & Industry, Government of India",
    image: asset("spices-board-india.jpg"),
    file: "certificates/spices-board-india.pdf",
    downloadName: "Spices Board India Certificate.pdf",
  },
  {
    name: "FSSAI",
    description: "Food Safety and Standards Authority of India",
    image: asset("fssai.png"),
    file: "certificates/fssai.pdf",
    downloadName: "FSSAI Certificate.pdf",
  },
  {
    name: "Certificate of Incorporation",
    description: "Company registration certificate issued by the Registrar of Companies, India",
    image: asset("incorporation.jpeg"),
    file: "certificates/incorporation.pdf",
    downloadName: "Certificate of Incorporation.pdf",
  },
  {
    name: "GST Certificate",
    description: "Goods and Services Tax (GST) registration certificate",
    image: asset("GST.jpeg"),
    file: "certificates/gst.pdf",
    downloadName: "GST Certificate.pdf",
  },
  {
    name: "Importer Exporter Code (IEC)",
    description: "Importer Exporter Code issued by the Directorate General of Foreign Trade",
    image: asset("importExportCode.jpeg"),
    file: "certificates/importer-exporter-code.pdf",
    downloadName: "Importer Exporter Code (IEC).pdf",
  },
].filter((c) => c.image);
