import { CAREERS_EMAIL, COMPANY, fullAddress, waLink } from '../data/site'
import { useJobs } from '../data/jobs'
import { Social } from '../components/Layout'
import { EnquiryForm, PageHero, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

const applyMail = (job) => `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(job ? `Job application – ${job.title}` : 'Job application – CV')}&body=${encodeURIComponent(
  `Hello ${COMPANY.name} team,\n\nI would like to apply${job ? ` for the ${job.title} role` : ''}. My CV is attached.\n\nName:\nMobile number:\nCity:\nExperience:\n\nThank you.`)}`

// Google Jobs structured data, only for live openings.
function jobsLd(jobs) {
  return {
    '@context': 'https://schema.org',
    '@graph': jobs.map((j) => ({
      '@type': 'JobPosting',
      title: j.title,
      description: `${j.highlight ? `<p>${j.highlight}</p>` : ''}<p>${j.summary}</p>${j.areas?.length ? `<p>Areas: ${j.areas.join(', ')}</p>` : ''}${j.salary ? `<p>Salary: ${j.salary}</p>` : ''}${j.duties?.length ? `<ul>${j.duties.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}`,
      datePosted: j.posted,
      ...(j.closes ? { validThrough: `${j.closes}T23:59` } : {}),
      ...(j.type ? { employmentType: { 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Contract: 'CONTRACTOR' }[j.type] || 'OTHER' } : {}),
      hiringOrganization: { '@type': 'Organization', name: COMPANY.legalName, sameAs: COMPANY.domain },
      jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: COMPANY.address.line2, addressLocality: COMPANY.address.city, postalCode: COMPANY.address.pin, addressRegion: COMPANY.address.state, addressCountry: 'IN' } },
    })),
  }
}

function Careers({ jobs, status }) {
  return (
    <section className="section careers" id="careers" aria-labelledby="careers-title">
      <div className="container">
        <div className="shead shead--center reveal">
          <span className="eyebrow">Careers</span>
          <h2 id="careers-title">Work with us</h2>
          <p>Join a growing Mumbai food company behind the TRIMURTI and SLUQ brands.</p>
        </div>

        {status === 'loading' ? (
          <div className="careers__loading" role="status" aria-live="polite">
            <span className="careers__spinner" aria-hidden="true" /> Loading current openings…
          </div>
        ) : jobs.length > 0 ? (
          <div className="jobs">
            {jobs.map((j) => (
              <article key={j.id} className="job reveal">
                <div className="job__head">
                  <h3>{j.title}</h3>
                  {j.type && <span className="job__type">{j.type}</span>}
                </div>
                <ul className="job__meta">
                  <li><I.Pin /> {j.areas?.length ? `${j.areas.join(', ')} – ${j.location}` : j.location}</li>
                  {j.experience && <li><I.Users /> {/fresher/i.test(j.experience) ? `${j.experience} welcome` : `${j.experience} experience`}</li>}
                  {j.closes && <li><I.Check /> Apply by {new Date(j.closes).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</li>}
                </ul>
                {j.highlight && <p className="job__highlight"><I.Chart /> {j.highlight}</p>}
                <p>{j.summary}</p>
                {j.salary && <p className="job__salary"><strong>Salary:</strong> {j.salary}</p>}
                {j.duties?.length > 0 && <h4 className="job__h">What you'll do</h4>}
                {j.duties?.length > 0 && <ul className="job__duties">{j.duties.map((d) => <li key={d}>{d}</li>)}</ul>}
                <div className="job__actions">
                  <a className="btn btn--red" href={applyMail(j)}><I.Mail /> Apply by email</a>
                  <a className="btn btn--outline" href={waLink(`Hello, I'm interested in the ${j.title} job at ${COMPANY.name}.`)} target="_blank" rel="noopener noreferrer"><I.WhatsApp size={18} /> Ask on WhatsApp</a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="careers__empty reveal">
            <span className="careers__icon"><I.Users /></span>
            <div>
              <h3>No openings right now</h3>
              <p>We're not hiring at the moment, but we're always happy to hear from people who would like to work with us. Send your CV and we'll get in touch when a suitable role opens.</p>
            </div>
          </div>
        )}

        <div className="careers__cv reveal">
          <div>
            <strong>Send your CV</strong>
            <span>Email <a href={applyMail(null)}>{CAREERS_EMAIL}</a> with your CV attached, and mention the kind of work you're looking for.</span>
          </div>
          <a className="btn btn--navy" href={applyMail(null)}><I.Mail /> Email your CV</a>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  const { jobs, status } = useJobs()
  usePageMeta({
    title: 'Contact Us',
    description: `Contact Trimurti Food Products, Sakinaka, Mumbai 400072. Phone / WhatsApp ${COMPANY.phone}, email ${COMPANY.email}.`,
    path: '/contact',
    jsonLd: jobs.length ? jobsLd(jobs) : undefined,
  })
  const cards = [
    [<I.WhatsApp key="i" />, 'WhatsApp', COMPANY.phone, waLink('Hello Trimurti Food Products!'), true],
    [<I.Phone key="i" />, 'Call us', COMPANY.phone, `tel:+${COMPANY.phoneRaw}`],
    [<I.Mail key="i" />, 'Email', COMPANY.email, `mailto:${COMPANY.email}`],
    [<I.Pin key="i" />, 'Visit us', fullAddress(), `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapQuery)}`, true],
  ]
  return (
    <>
      <PageHero crumbs={[['Contact Us', null]]} eyebrow="Get in touch" title="Contact Us"
        text="Questions about our products, an order or a business partnership? We're happy to help." />

      <section className="section">
        <div className="container contact">
          <div className="contact__cards reveal">
            {cards.map(([icon, label, value, href, ext]) => (
              <a key={label} href={href} className="ccard" {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="ccard__icon">{icon}</span>
                <span><small>{label}</small>{value}</span>
              </a>
            ))}
            <div className="ccard ccard--social">
              <span><small>Follow us</small>Facebook · Instagram · YouTube</span>
              <Social className="social--dark" />
            </div>
          </div>
          <EnquiryForm type="contact" />
        </div>
      </section>

      <Careers jobs={jobs} status={status} />

      <section className="map" aria-label="Map">
        <iframe title={`Map showing ${COMPANY.name}, ${COMPANY.address.line2}, Mumbai`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&output=embed`} />
      </section>
    </>
  )
}
