import { createFileRoute } from "@tanstack/react-router";

const facebook = "https://www.facebook.com/profile.php?id=61596267396706";
const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";
const jobPhotoTruck = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/f79c0a9b-d1d7-4192-ad9c-2500c3d434fc.jpg";
const jobPhotoLoad = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/15d0c0e3-03d9-4708-b32e-eea0a2203ce5.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NewsomMovers | Moving Help, Loading & Unloading in Pensacola" },
    { name: "description", content: "Family-owned moving help in Pensacola, Florida. Loading and unloading for homes, apartments, storage, U-Boxes, trucks and trailers. 2 movers from $98/hour, with 3- and 4-person crew options available. Call (850) 503-1865." },
  ] }),
  component: Home,
});

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="NewsomMovers home"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a>;
}

function Header() {
  return <header className="site-header"><Brand /><nav aria-label="Main navigation"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></nav><a className="header-call" href={phone}>Call Now <span>(850) 503-1865</span></a></header>;
}

function Home() {
  return <main id="home" className="nm-home">
    <Header />
    <section className="hero nm-hero">
      <div className="hero-photo" role="img" aria-label="NewsomMovers truck and real moving job photo" />
      <div className="hero-shade" />
      <div className="nm-hero-copy">
        <div className="nm-eyebrow"><span /> FAMILY OWNED AND OPERATED <i /> PENSACOLA, FLORIDA</div>
        <div className="nm-wordmark">Newsom<span>Movers</span></div>
        <h1>YOUR MOVE.<br /><em>OUR MISSION.</em></h1>
        <div className="nm-values-line" aria-label="Our values: Family, Faith, Trust, Respect, Honor and Integrity">FAMILY <i>·</i> FAITH <i>·</i> TRUST <i>·</i> RESPECT <i>·</i> HONOR <i>·</i> INTEGRITY</div>
        <p>Big or small, planned or urgent. Get the extra hands you need to make moving day easier.</p>
        <div className="hero-actions"><a className="nm-primary" href="/contact">GET MOVING HELP <b>↗</b></a><a className="nm-ghost" href={phone}>CALL (850) 503-1865</a></div>
        <div className="nm-hero-proof"><span>LOADING</span><b>·</b><span>UNLOADING</span><b>·</b><span>SPECIALTY MOVES</span></div>
      </div>
      <div className="nm-brand-orbit" aria-label="NewsomMovers original logo in a circular brand seal">
        <div className="nm-orbit-ring nm-orbit-ring-one" /><div className="nm-orbit-ring nm-orbit-ring-two" />
        <div className="nm-logo-disc"><img src={logo} alt="NewsomMovers, Your Move. Our Mission!" /></div>
        <div className="nm-orbit-tag nm-tag-top">FAMILY OWNED</div><div className="nm-orbit-tag nm-tag-bottom">YOUR MOVE. OUR MISSION.</div>
      </div>
      <div className="nm-hero-bottom"><span>LOCAL MOVING LABOR</span><span>PENSACOLA + SURROUNDING AREAS</span></div>
    </section>

    <section className="nm-rate-showcase" aria-label="Starting hourly rates">
      <div className="nm-rate-intro"><span>STRAIGHTFORWARD PRICING</span><h2>Pick your crew.<br /><em>Know your rate.</em></h2></div>
      <a className="nm-rate-card" href="/pricing"><span>2 MOVERS</span><strong>$98<small>/HR</small></strong><b>2-HOUR MINIMUM</b><i>VIEW DETAILS ↗</i></a>
      <a className="nm-rate-card nm-rate-featured" href="/pricing"><span>3 MOVERS</span><strong>$139<small>/HR</small></strong><b>3-HOUR MINIMUM</b><i>VIEW DETAILS ↗</i></a>
      <a className="nm-rate-card" href="/pricing"><span>4 MOVERS</span><strong>$179<small>/HR</small></strong><b>4-HOUR MINIMUM</b><i>VIEW DETAILS ↗</i></a>
      <div className="nm-rate-note">Moving labor rates.<br />Minimums apply.</div>
    </section>

    <section className="nm-services" id="services">
      <div className="nm-section-head"><div><span className="nm-kicker">THE HELP YOU NEED, RIGHT WHEN YOU NEED IT</span><h2>WE MOVE THE HEAVY.<br /><em>YOU HANDLE THE NEXT.</em></h2></div><a className="nm-text-link" href="/services">EXPLORE ALL SERVICES ↗</a></div>
      <div className="nm-service-grid">
        <a className="nm-service-tile nm-service-main" href="/services"><img src={jobPhotoLoad} alt="Furniture and belongings secured inside a moving truck" loading="lazy" /><div className="nm-tile-shade"/><span className="nm-tile-index">01 / MOST REQUESTED</span><div><h3>Loading &<br />Unloading</h3><p>Houses, apartments, trucks and trailers.</p><b>SEE HOW WE HELP ↗</b></div></a>
        <a className="nm-service-tile nm-service-storage" href="/services"><div className="nm-tile-art nm-storage-art"><span>STORAGE</span><b>BOXES<br />IN. BOXES<br />OUT.</b></div><span className="nm-tile-index">02 / STORAGE</span><div><h3>Storage Units</h3><p>Move in, move out or reorganize your space.</p><b>EXPLORE ↗</b></div></a>
        <a className="nm-service-tile nm-service-truck" href="/services"><img src={jobPhotoTruck} alt="NewsomMovers moving truck ready for a job" loading="lazy"/><div className="nm-tile-shade"/><span className="nm-tile-index">03 / TRUCKS & CONTAINERS</span><div><h3>U-Boxes, Trucks<br />& Trailers</h3><p>Make your rental truck or container work harder.</p><b>EXPLORE ↗</b></div></a>
        <a className="nm-service-tile nm-service-special" href="/emergency"><div className="nm-tile-art nm-special-art"><span>WHEN IT CAN'T WAIT</span><b>URGENT<br />& SPECIALTY<br />MOVES</b></div><span className="nm-tile-index">04 / EXTRA CARE</span><div><h3>Emergency Help</h3><p>Ask about safes, pianos and specialty pieces.</p><b>GET HELP NOW ↗</b></div></a>
      </div>
    </section>

    <section className="nm-real-work"><div className="nm-real-copy"><span className="nm-kicker">REAL PEOPLE. REAL MOVING DAYS.</span><h2>READY TO GET<br /><em>IT MOVED?</em></h2><p>We bring the helping hands. You bring the truck, trailer or moving container. Let's make your next move feel more manageable.</p><a className="nm-primary" href="/contact">REQUEST MOVING HELP ↗</a></div><figure><img src={jobPhotoTruck} alt="NewsomMovers truck on a moving job" loading="lazy"/><figcaption>YOUR MOVE. OUR MISSION.</figcaption></figure><figure><img src={jobPhotoLoad} alt="Carefully loaded moving truck" loading="lazy"/><figcaption>LOAD IT RIGHT. MOVE WITH CONFIDENCE.</figcaption></figure></section>

    <section className="nm-flyers">
      <div className="nm-flyer-heading"><span className="nm-kicker">TAKE A CLOSER LOOK</span><h2>THE NEWSOMMOVERS<br /><em>PLAYBOOK.</em></h2><p>Our service guides, all in one place. Tap a flyer to view it full size.</p></div>
      <div className="nm-flyer-grid"><a href="/flyers/loading-unloading-pricing.png" target="_blank" rel="noreferrer"><img src="/flyers/loading-unloading-pricing.png" alt="NewsomMovers loading and unloading services and pricing flyer"/><span>LOADING & UNLOADING <b>↗</b></span></a><a href="/flyers/stress-free-moving.png" target="_blank" rel="noreferrer"><img src="/flyers/stress-free-moving.png" alt="NewsomMovers stress-free moving flyer"/><span>STRESS-FREE MOVING <b>↗</b></span></a><a href="/flyers/brand-flyer.png" target="_blank" rel="noreferrer"><img src="/flyers/brand-flyer.png" alt="NewsomMovers brand flyer"/><span>MEET NEWSOMMOVERS <b>↗</b></span></a></div>
    </section>

    <section className="nm-urgent"><div className="nm-urgent-mark">NM</div><div><span>SHORT NOTICE? LAST MINUTE?</span><h2>WHEN IT CAN'T WAIT,<br /><em>CALL NEWSOMMOVERS.</em></h2><p>Emergency moving assistance and specialty-item requests depend on crew availability and job requirements.</p></div><div className="nm-urgent-actions"><a href="/emergency">EMERGENCY HELP ↗</a><a href={phone}>CALL (850) 503-1865</a></div></section>



    <section className="nm-why"><div className="nm-why-title"><span className="nm-kicker">A LOCAL CREW WITH A PERSONAL TOUCH</span><h2>FAMILY OWNED.<br /><em>MOVE-READY.</em></h2><p>NewsomMovers is a family-owned and operated moving labor service based in Pensacola, Florida. We help with the hard work so you can focus on what's next.</p><a href="/get-to-know-us">GET TO KNOW US ↗</a></div><div className="nm-why-points"><article><b>01</b><div><h3>Practical moving help</h3><p>Support for homes, apartments, storage facilities, U-Boxes, trucks and trailers.</p></div></article><article><b>02</b><div><h3>Rates you can see</h3><p>Published hourly crew rates and minimums, with job details discussed before booking.</p></div></article><article><b>03</b><div><h3>Talk to our team</h3><p>Call or send a request. We'll discuss your move and confirm availability.</p></div></article></div></section>

    <section className="nm-final-cta"><div className="nm-final-logo"><img src={logo} alt="NewsomMovers logo"/></div><div><span>LET'S GET YOUR MOVE IN MOTION</span><h2>YOUR MOVE.<br /><em>OUR MISSION.</em></h2><p>Tell us what you need. We'll help you plan the next step.</p></div><div className="nm-final-actions"><a href="/contact">CONTACT US ↗</a><a href={phone}>(850) 503-1865</a><a href={email}>NEWSOMMOVERS@GMAIL.COM</a></div></section>

    <footer className="nm-footer"><Brand light/><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a><a href={facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Family Owned and Operated · Pensacola, Florida</small></footer>
  </main>;
}
