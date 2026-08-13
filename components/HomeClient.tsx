"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Fish, Leaf, Sparkles, Users, Waves } from "lucide-react";

function Palm({ flip = false, small = false }: { flip?: boolean; small?: boolean }) {
  return (
    <motion.div
      aria-hidden
      className={`goa-palm ${flip ? "flip" : ""} ${small ? "small" : ""}`}
      animate={{ rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="palm-trunk" />
      <i className="palm-leaf p1" /><i className="palm-leaf p2" /><i className="palm-leaf p3" />
      <i className="palm-leaf p4" /><i className="palm-leaf p5" /><i className="palm-leaf p6" />
    </motion.div>
  );
}

function Birds({ extra = false }: { extra?: boolean }) {
  const count = extra ? 6 : 4;
  return (
    <div className={`flying-birds ${extra ? "birds-wide" : ""}`} aria-hidden>
      {Array.from({ length: count }).map((_, n) => (
        <motion.span
          key={n}
          className={`bird b${n + 1}`}
          animate={{ x: [0, 150, 310], y: [0, n % 2 ? 15 : -10, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 10 + n * 2.2, repeat: Infinity, ease: "linear", delay: n * 1.7 }}
        />
      ))}
    </div>
  );
}

function WavesMotion() {
  return (
    <div className="waves-motion" aria-hidden>
      {["w1", "w2", "w3", "w4"].map((w, i) => (
        <motion.div key={w} className={`wave-line ${w}`} animate={{ x: i % 2 ? [0, 45, 0] : [0, -35, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * .6 }} />
      ))}
    </div>
  );
}

export default function HomeClient() {
  const reduced = useReducedMotion();

  const handleStepClick = (step: number) => {
    if (step === 0) {
      window.location.href = "/create#upload";
    } else if (step === 1) {
      window.location.href = "/create#editor";
    } else if (step === 2) {
      window.location.href = "/create#export";
    }
  };

  return (
    <main className="home-page">
      <Birds extra />
      <header className="home-nav">
        <Link href="/" className="home-logo">HH / GOA <b>26</b></Link>
        <div className="home-date">GOA · INDIA · 28—31 OCT 2026</div>
        <Link href="/create" className="home-nav-btn">BUILD YOUR FRAME <ArrowUpRight size={15} /></Link>
      </header>

      <section className="home-hero">
        <Palm />
        <Palm flip />
        <div className="hero-grid-lines" aria-hidden />
        <div className="hero-copy">
          <div className="tiny-label"><span /> OPEN TRIALS <b>·</b> FRAME GENERATOR</div>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            GOA<br /><em>2026.</em>
          </motion.h1>
          <p>Turn your photo into a Hacker House Goa 2026 builder signal. Add your name, move your photo, choose your visual system, then ship it straight to the feed.</p>
          <div className="hero-buttons">
            <Link href="/create" className="hero-primary"><Sparkles size={18} /> ADD MY PHOTO <ArrowUpRight size={17} /></Link>
            <Link href="/team" className="hero-secondary"><Users size={18} /> BUILD A TEAM FRAME</Link>
          </div>
          <div className="hero-meta"><span>NO LOGIN</span><span>INSTANT</span><span>1080 × 1080 PNG</span><span>#FRAMEINGOA</span></div>
        </div>

        <motion.div className="hero-preview" initial={reduced ? false : { opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: -1 }} transition={{ duration: .8, delay: .1 }}>
          <Birds />
          <div className="preview-top"><b>HH / GOA <i>26</i></b><span>BUILD_SIGNAL</span></div>
          <div className="preview-image">
            <div className="preview-sun" />
            <div className="preview-palms"><span /><span /></div>
            <div className="preview-photo"><span>YOUR</span><strong>PHOTO</strong></div>
            <div className="preview-ring" />
            <div className="preview-label">BUILDING<br /><b>YOUR SIGNAL</b></div>
            <div className="preview-code">HH26-GOA7</div>
          </div>
          <div className="preview-bottom"><span>GOA · INDIA</span><b>28—31 OCT 2026</b></div>
          <div className="preview-sticker">DRAG IT.<br />MAKE IT YOURS.</div>
        </motion.div>
      </section>

      <section className="steps-section">
        <div className="steps-head"><span>01—03 / THE LOOP</span><h2>DROP. MOVE. <em>SHIP.</em></h2></div>
        <div className="steps-grid">
          {[
            ["01", "DROP", "Any angle. Any vibe. Your photo stays the hero."],
            ["02", "MOVE", "Choose a visual system, then drag and zoom until it feels yours."],
            ["03", "SHIP", "Save a real PNG and take your new Goa identity to X."],
          ].map(([n, title, copy], i) => (
            <motion.div 
              key={n} 
              className="step-box" 
              whileHover={reduced ? undefined : { y: -7 }}
              onClick={() => handleStepClick(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleStepClick(i)}
            >
              <div className="step-top"><span>{n}</span><ArrowUpRight size={18} /></div>
              <h3>{title}</h3><p>{copy}</p>
              <div className="step-icon">{i === 0 ? <Leaf /> : i === 1 ? <Waves /> : <Fish />}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="enter-section">
        <Birds extra />
        <Palm /><Palm flip />
        <div className="enter-copy">
          <span>READY WHEN YOU ARE</span>
          <h2>GET YOUR<br /><em>GOA SIGNAL.</em></h2>
          <p>One photo. One frame. One tiny piece of Goa you can carry into the internet.</p>
          <Link href="/create" className="enter-btn">ENTER THE FRAME <ArrowUpRight /></Link>
        </div>
        <div className="enter-orbit" aria-hidden><div /><div /><div /></div>
      </section>

      <footer className="home-footer">
        <div className="footer-main">
          <div><span>HH / GOA 26</span><h2>SEE YOU<br /><em>IN PARADISE.</em></h2></div>
          <div className="footer-palm-wrap"><Palm small /></div>
          <div className="footer-date">GOA · INDIA<br />28—31 OCT 2026<br /><b>#FRAMEINGOA</b></div>
        </div>
        <div className="footer-components">
          <div><b>☀</b><span>SUN SIGNAL</span><small>build bright</small></div>
          <div><b>≈</b><span>TIDAL FLOW</span><small>keep moving</small></div>
          <div><b>↗</b><span>BUILDER MODE</span><small>ship something</small></div>
          <div><b>◌</b><span>GOA 2026</span><small>leave a signal</small></div>
        </div>
        <div className="footer-last"><span>NO LOGIN · LOCAL-FIRST PHOTO PROCESSING</span><span>MADE FOR BUILDERS · NOT TOURISTS</span></div>
      </footer>
    </main>
  );
}
