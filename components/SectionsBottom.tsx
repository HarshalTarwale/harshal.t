import type { CSSProperties } from 'react';
import { checks, links, toolkit, zones } from '@/data/site';
import { BriefForm } from './BriefForm';
import { Clock } from './Clock';

/* Why me, Contact and Footer. Markup and copy match DESIGN/index.html. */

export function Why() {
  return (
    <section className="section why lined" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="section-head">
          <p className="label" data-scramble="">(05) — Why me</p>
          <h2 id="why-title" className="display" data-split="">Designer’s eye. <em>Developer’s</em> brain.</h2>
        </div>

        <div className="bento">
          {/* Design ↔ Code compare (native range input = keyboard + touch accessible) */}
          <div className="tile tile--compare">
            <div className="tile-copy">
              <h3>One person, zero handoff</h3>
              <p>What I design is exactly what gets built. Drag to see both sides.</p>
            </div>
            <div className="compare" style={{ '--pos': '50%' } as CSSProperties}>
              <div className="compare-pane compare-design" aria-hidden="true">
                <div className="mock-card">
                  <span className="mock-guide mock-guide--x" /><span className="mock-guide mock-guide--y" />
                  <span className="mock-chip">New collection</span>
                  <p className="mock-h">Heirlooms,<br /><em>reimagined</em></p>
                  <span className="mock-btn">Shop now →</span>
                  <span className="mock-spec mock-spec--a">24</span><span className="mock-spec mock-spec--b">Syne 700 / 44</span>
                </div>
                <span className="compare-tag">Figma</span>
              </div>
              <div className="compare-pane compare-code" aria-hidden="true">
                <pre><code><b>export function</b> <i>Hero</i>{'() {\n  '}<b>return</b>{' (\n    <'}<i>section</i> className=<s>&quot;hero&quot;</s>{'>\n      <'}<i>Chip</i>{'>New collection</'}<i>Chip</i>{'>\n      <'}<i>h1</i>{'>\n        Heirlooms,\n        <'}<i>em</i>{'>reimagined</'}<i>em</i>{'>\n      </'}<i>h1</i>{'>\n      <'}<i>Button</i> href=<s>&quot;/shop&quot;</s>{'>\n        Shop now →\n      </'}<i>Button</i>{'>\n    </'}<i>section</i>{'>\n  );\n}'}</code></pre>
                <span className="compare-tag">Code</span>
              </div>
              <input className="compare-range" type="range" min="0" max="100" defaultValue="50" aria-label="Compare the design and the code" />
              <span className="compare-handle" aria-hidden="true"><i>⟷</i></span>
            </div>
          </div>

          {/* Motion */}
          <div className="tile tile--motion">
            <div className="tile-copy">
              <h3>Motion that feels expensive</h3>
              <p>Smooth scroll, reveals and micro-interactions — tuned, never heavy.</p>
            </div>
            <div className="motion-play">
              <span className="mp-word" data-mp="">Hover{' '}me</span>
              <span className="mp-orb" aria-hidden="true" />
            </div>
          </div>

          {/* Secure */}
          <div className="tile tile--secure">
            <div className="tile-copy">
              <h3>Secure &amp; tested</h3>
              <p>The boring things, done properly.</p>
            </div>
            <ul className="checks">
              {checks.map(c => <li key={c}><span>✓</span> {c}</li>)}
            </ul>
          </div>

          {/* Time zones */}
          <div className="tile tile--zones">
            <div className="tile-copy">
              <h3>Working across time zones</h3>
              <p>Clients in India, the UAE and the UK.</p>
            </div>
            <ul className="zones">
              {zones.map(z => <li key={z.city}><span>{z.city}</span><Clock tz={z.tz} /></li>)}
            </ul>
          </div>

          {/* Stack */}
          <div className="tile tile--stack">
            <div className="tile-copy">
              <h3>The toolkit</h3>
              <p>Modern, proven tools — picked for your project, not for the trend.</p>
            </div>
            <div className="stack-rows" aria-label="Tools I use">
              {toolkit.map((row, i) => (
                <div key={i} className="stack-row" data-marquee={i === 0 ? '1' : '-1'}>
                  <div className="tape-track">{row.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const contactLinks = [
  { label: 'WhatsApp', href: links.whatsapp },
  { label: 'Email', href: links.mailto },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'Instagram', href: links.instagram },
  { label: 'GitHub', href: links.github },
];

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-bg" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="label label--dark" data-scramble="">(07) — Your next big thing</p>
          <h2 id="contact-title" className="contact-title" data-split="">Let’s make your website <em>iconic.</em></h2>
          <p className="contact-lede">A fresh idea, an ambitious rebuild, or something you can’t quite put into words yet. Tell me about it — you’ll get a reply within 24 hours.</p>
          <ul className="contact-links">
            {contactLinks.map(l => (
              <li key={l.label}><a href={l.href} {...(l.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}><span>{l.label}</span><span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </div>
        <BriefForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-col">
          <p className="label">Menu</p>
          <a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#faq">FAQ</a><a href="#contact">Connect</a>
        </div>
        <div className="footer-col">
          <p className="label">Socials</p>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={links.mailto}>{links.email}</a>
        </div>
        <div className="footer-col">
          <p className="label">Local time</p>
          <p className="footer-time"><Clock tz="Asia/Kolkata" seconds /> <span>Nagpur, IST</span></p>
        </div>
        <div className="footer-col footer-col--end">
          <a className="to-top magnetic" href="#top" aria-label="Back to top"><span aria-hidden="true">↑</span></a>
        </div>
      </div>
      <div className="footer-mark" aria-hidden="true">
        <span className="fm-inner">{[...'harshal.t'].map((ch, i) => <span key={i} className="ch">{ch}</span>)}</span>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Harshal Tarwale</span>
        <span>Designed &amp; built by me — obviously.</span>
      </div>
    </footer>
  );
}
