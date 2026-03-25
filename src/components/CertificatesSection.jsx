import SectionHeading from './SectionHeading';

function CertificatesSection({ certificates }) {
  return (
    <section className="section" id="certificates">
      <div className="container">
        <SectionHeading
          eyebrow="Certificates"
          title="Certifications that demonstrate a strong learning mindset"
          description="Notable credential-backed progress across cloud, networking, AI, and core CS topics."
        />

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article key={certificate} className="card certificate-card">
              <p>{certificate}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CertificatesSection;
