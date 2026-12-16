import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Mail } from 'lucide-react'
import GitHubIcon from '../components/GitHubIcon'
import PageHeader from '../components/PageHeader'
import { profile } from '../data/siteData'

const channels = [
  {
    key: 'email',
    label: 'Email',
    hint: 'Best for research conversations',
    icon: Mail,
    toHref: (value) => `mailto:${value}`,
    display: (value) => value,
  },
  {
    key: 'github',
    label: 'GitHub',
    hint: 'Code, notebooks, and READMEs',
    icon: GitHubIcon,
    toHref: (value) => value,
    display: (value) => value.replace(/^https?:\/\//, ''),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    hint: 'Professional background',
    icon: BriefcaseBusiness,
    toHref: (value) => value,
    display: (value) => value.replace(/^https?:\/\/(www\.)?/, ''),
  },
  {
    key: 'scholar',
    label: 'Google Scholar',
    hint: 'Publications',
    icon: GraduationCap,
    toHref: (value) => value,
    display: () => 'Scholar profile',
  },
]

export default function ContactPage() {
  const available = channels.filter((channel) => profile.links[channel.key])

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk research,"
        accent="or build something useful."
        intro="I’m open to research collaborations, mentorship, and conversations about machine learning, language technology, and inclusive AI."
      />

      <section className="section section-tight contact-layout">
        <div className="contact-intro glass reveal">
          <p className="bento-label">Especially interested in</p>
          <ul className="dot-list">
            <li>Undergraduate research opportunities in NLP and LLMs</li>
            <li>Work on language technology for low-resource languages</li>
            <li>Advice from researchers on the path to a PhD</li>
          </ul>
          <p className="contact-location">Based in {profile.location}</p>
        </div>

        <div className="contact-channels">
          {available.map(({ key, label, hint, icon: Icon, toHref, display }, index) => {
            const value = profile.links[key]
            const href = toHref(value)
            const external = href.startsWith('http')

            return (
              <a
                key={key}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="channel glass reveal"
                style={{ '--delay': `${index * 60}ms` }}
              >
                <span className="channel-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="channel-text">
                  <strong>{label}</strong>
                  <small>{hint}</small>
                  <span className="channel-value">{display(value)}</span>
                </span>
                <ArrowUpRight size={18} className="channel-arrow" aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}
