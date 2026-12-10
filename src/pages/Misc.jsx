import { COMPANY, fullAddress } from '../data/site'
import { PageHero, usePageMeta } from '../components/Shared'

export function Privacy() {
  usePageMeta({ title: 'Privacy Policy', description: `Privacy policy of ${COMPANY.name}.`, path: '/privacy' })
  return (
    <>
      <PageHero crumbs={[['Privacy Policy', null]]} title="Privacy Policy" />
      <section className="section section--tight">
        {/* Have this policy reviewed before publishing. */}
        <div className="container prose">
          <p>This website is run by {COMPANY.legalName}, {fullAddress()}. This page explains what information we receive through it.</p>
          <h2>Enquiry forms</h2>
          <p>Our forms do not save your details on this website. When you press send, your details are placed into a WhatsApp message or an email that you choose to send to us. We receive only what you send.</p>
          <h2>How we use your information</h2>
          <p>We use your name, phone number, email, location and message only to reply to your enquiry and to discuss orders or business with you. We do not sell your information.</p>
          <h2>Other services</h2>
          <p>This website uses Google Fonts and an embedded Google Map, and links to WhatsApp, Facebook, Instagram and YouTube. These services may collect technical information under their own privacy policies.</p>
          <h2>Contact</h2>
          <p>For any question about privacy, write to <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
        </div>
      </section>
    </>
  )
}
