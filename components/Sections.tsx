import type { CSSProperties } from 'react';
import { cases, links, moreBuilds, pricingNote, processSteps, replyPromise, services, stats } from '@/data/site';
import { Btn } from './Btn';
import { Clock } from './Clock';
import { CurrencySwitch } from './CurrencySwitch';
import { HeroArt } from './HeroArt';
import { LanyardStage } from './LanyardStage';

/* Sections from the top of the page down to Process. Markup and copy match DESIGN/index.html;
   motion is applied afterwards by lib/motion.ts (hidden states are only ever set by JS). */

/* eslint-disable @next/next/no-img-element -- sizes and lazy-loading match the design's CSS exactly */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <HeroArt />

      <div className="hero-content">
        <a className="wordmark" href="#top" aria-label="harshal.t — Harshal Tarwale, home">harshal.t</a>
        <h1 className="hero-title" id="hero-heading">
          <span className="hl hl-1"><span className="hl-mask"><span className="hl-in">Let’s make your</span></span></span>
          <span className="hl hl-2"><span className="hl-mask"><span className="hl-in"><span className="hl-word">Website</span> <span className="hl-word">iconic.</span></span></span></span>
        </h1>
        <p className="hero-sub">Websites, online stores and business systems for brands in India, the UAE and the UK — designed and built by one person.</p>
        <div className="hero-actions">
          <Btn href="#contact" label="Get a free quote" className="btn--fire magnetic" />
          <Btn href="#work" label="See the work" icon="right" className="btn--ghost magnetic" after={<sup className="btn-count" aria-hidden="true">{cases.length + moreBuilds.length}</sup>} />
        </div>
      </div>

      <div className="hero-meta">
        <p className="hero-avail"><span className="status-dot" aria-hidden="true" /> {replyPromise}</p>
        <a className="hero-scroll" href="#about" aria-label="Scroll to the next section"><span>Scroll</span><i aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export function Tape() {
  return (
    <section className="tape" aria-label="What I build">
      <div className="tape-row tape-row--fire" data-marquee="1">
        <div className="tape-track">
          <span>Websites</span><i>✺</i><span>Online stores</span><i>✺</i><span>Web apps</span><i>✺</i><span>UI/UX design</span><i>✺</i><span>Dashboards</span><i>✺</i><span>Landing pages</span><i>✺</i>
        </div>
      </div>
      <div className="tape-row tape-row--dark" data-marquee="-1" aria-hidden="true">
        <div className="tape-track">
          <span>Figma</span><i>→</i><span className="ol">Code</span><i>→</i><span>Live</span><i>✺</i><span>Design</span><i>×</i><span className="ol">Develop</span><i>✺</i><span>Figma</span><i>→</i><span className="ol">Code</span><i>→</i><span>Live</span><i>✺</i>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section about lined" id="about" aria-labelledby="about-title">
      {/* ID badge on a lanyard; its strap disappears up under the fire tape */}
      <LanyardStage />
      <div className="wrap about-grid">
        <div className="about-side" aria-hidden="true" />
        <div className="about-main">
          <p className="label" data-scramble="">(01) — Hello</p>
          <h2 id="about-title" className="sr-only">About Harshal</h2>
          <p className="statement" data-blur-reveal="">
            I’m Harshal — a designer who codes, and a developer who designs.
            I take your idea from the first <span className="chip-img"><img src="/assets/work/maison-chip.jpg" alt="" loading="lazy" /></span> Figma frame to a fast, secure, <em>live</em> product: websites, online stores and web apps for brands in India, Dubai and the UK.
            One person. <span className="chip-img"><img src="/assets/work/erayah-chip.jpg" alt="" loading="lazy" /></span> Zero handoff. Nothing lost in <em>translation.</em>
          </p>
          <div className="about-foot">
            <a className="link-arrow magnetic" href="#work"><span>See what I’ve shipped</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg></a>
            <p className="about-meta">
              <span><span className="status-dot" aria-hidden="true" /> {replyPromise}</span>
              <span>Nagpur, India · <Clock tz="Asia/Kolkata" /> IST</span>
            </p>
          </div>
        </div>
      </div>

      <div className="wrap stats" role="list">
        {stats.map(s => (
          <div key={s.label} className="stat" role="listitem">
            <p className="stat-num"><span data-count={s.count}>{s.count}</span>{s.plus && <sup>+</sup>}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section services" id="services" data-nav-light="" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <p className="label" data-scramble="">(02) — Services</p>
          <h2 id="services-title" className="display" data-split="">What I <em>do</em> for you</h2>
          <p className="section-lede">Everything your product needs to look sharp, load fast and win customers — designed and engineered by the same pair of hands.</p>
        </div>

        <ol className="service-rows">
          {services.map(s => (
            <li key={s.num} className="service-row">
              <span className="sr-num">{s.num}</span>
              <h3 className="sr-title">{s.title}</h3>
              <p className="sr-price"><span>Starting from</span><b className="cur cur-inr">{s.from.inr}</b><b className="cur cur-usd">{s.from.usd}</b></p>
              <p className="sr-desc">{s.desc}</p>
              <ul className="sr-tags">{s.tags.map(t => <li key={t}>{t}</li>)}</ul>
              <span className="sr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
            </li>
          ))}
        </ol>
        <div className="services-foot">
          <div className="services-meta">
            <p className="services-note">{pricingNote}</p>
            <CurrencySwitch />
          </div>
          <a className="link-arrow" href="#contact"><span>Get your fixed quote</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg></a>
        </div>
      </div>
    </section>
  );
}

function GlideIllustration() {
  return (
    <div className="case-visual case-visual--app" aria-label="Illustration of the Glide interface" role="img">
      <div className="app">
        <aside className="app-side">
          <p className="app-logo">Glide<sup>✦</sup></p>
          <ul>
            {['Dashboard', 'Inventory', 'Sales', 'Invoices', 'Accounting', 'CRM', 'Procurement', 'HR', 'Manufacturing'].map(item => (
              <li key={item} className={item === 'Sales' ? 'on' : undefined}>{item}</li>
            ))}
          </ul>
        </aside>
        <div className="app-main">
          <div className="app-bar"><span>Invoice</span><span className="pill">GST · India</span><span className="pill pill--ok">RLS isolated</span></div>
          <div className="app-cards">
            {[['Stock', '72%'], ['Receivables', '48%'], ['Orders', '86%']].map(([name, w]) => (
              <div key={name} className="app-card"><span>{name}</span><b className="bar-anim" style={{ '--w': w } as Vars}><i /></b></div>
            ))}
          </div>
          <div className="app-ledger">
            <p className="app-ledger-head"><span>Journal entry</span><span>Dr</span><span>Cr</span></p>
            <p><span>Accounts receivable</span><span>●</span><span /></p>
            <p><span>Sales revenue</span><span /><span>●</span></p>
            <p><span>Tax payable</span><span /><span>●</span></p>
            <p className="app-ledger-foot"><span>Balanced</span><span className="tick">✓</span><span /></p>
          </div>
          <div className="app-chart" aria-hidden="true">
            {['30%', '45%', '38%', '60%', '52%', '74%', '66%', '88%'].map((h, i) => <i key={i} style={{ '--h': h } as Vars} />)}
          </div>
        </div>
      </div>
      <p className="app-caption">Interface illustration</p>
    </div>
  );
}

export function Work() {
  const total = String(cases.length).padStart(2, '0');
  return (
    <section className="section work lined" id="work" aria-labelledby="work-title">
      <div className="wrap section-head section-head--split">
        <div>
          <p className="label" data-scramble="">(03) — Selected work</p>
          <h2 id="work-title" className="display" data-split="">Work that <em>works.</em></h2>
        </div>
        <p className="section-lede">Brands, stores and products live on the web right now. A few favourites, from storefronts to full business systems.</p>
      </div>

      <div className="stack">
        {cases.map((c, i) => (
          <article key={c.title} className={`case${c.shot ? '' : ' case--product'}`} style={{ '--tint': c.tint, '--tint-2': c.tint2 } as Vars}>
            <div className="case-inner">
              <header className="case-top"><span>{String(i + 1).padStart(2, '0')} / {total}</span><span>{c.category}</span><span>2026</span></header>
              <div className="case-body">
                <div className="case-info">
                  <h3 className="case-title">{c.title}{c.sup && <sup>{c.sup}</sup>}</h3>
                  <p className="case-sub">{c.sub}</p>
                  <p className="case-desc">{c.desc}</p>
                  <ul className="case-tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul>
                  <Btn href={c.href} external label={c.cta} className="btn--fire case-link magnetic" />
                </div>
                {c.shot ? (
                  <div className="case-visual">
                    <div className="browser">
                      <div className="browser-bar"><i /><i /><i /><span>{c.shot.domain}</span></div>
                      <img src={c.shot.image} alt={c.shot.alt} loading="lazy" width={1440} height={900} />
                    </div>
                    <div className="phone"><img src={c.shot.mobile} alt="" loading="lazy" width={390} height={844} /></div>
                  </div>
                ) : (
                  <GlideIllustration />
                )}
              </div>
              <div className="case-shade" />
            </div>
          </article>
        ))}
      </div>

      {/* More builds */}
      <div className="wrap index">
        <div className="index-head">
          <h3 className="index-title">More <em>builds</em></h3>
          <p className="label">
            <span className="only-hover">Hover to preview — click to visit</span>
            <span className="only-touch">Tap any project to open it live</span>
          </p>
        </div>
        <ul className="index-list">
          {moreBuilds.map(b => (
            <li key={b.n}>
              <a href={b.href} target="_blank" rel="noopener noreferrer" data-preview={b.image}>
                <span className="ix-n">{b.n}</span>
                <span className="ix-name">{b.name}</span>
                <span className="ix-sector">{b.sector}</span>
                <span className="ix-stack">{b.stack}</span>
                <span className="ix-go" aria-hidden="true">↗</span>
                <img className="ix-thumb" src={b.image} alt="" loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
        <a className="link-arrow link-arrow--muted" href={links.github} target="_blank" rel="noopener noreferrer">
          <span>Everything else lives on GitHub</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
        </a>
      </div>
      <div className="index-preview" aria-hidden="true"><img alt="" /></div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="process-pin">
        <div className="wrap process-head">
          <p className="label" data-scramble="">(04) — Process</p>
          <h2 id="process-title" className="display" data-split="">From idea to <em>live</em>, in four steps.</h2>
        </div>
        <div className="process-rail">
          <div className="process-line" aria-hidden="true"><i /></div>
          <ol className="process-track">
            {processSteps.map(s => (
              <li key={s.n} className="step">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="step-out"><span>You get</span> {s.out}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
