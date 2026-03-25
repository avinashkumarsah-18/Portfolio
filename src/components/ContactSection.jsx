import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import SocialLinks from './SocialLinks';

function ContactSection({ contact }) {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let us connect for internships, collaborations, and software opportunities"
          description={contact.message}
        />

        <motion.div
          className="card contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-copy">
            <span className="mini-label">Primary Email</span>
            <a className="contact-line" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p>I reply best over email and can also share project details, resume updates, and profile links there.</p>
          </div>
          <SocialLinks contact={contact} className="contact-links" />
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
