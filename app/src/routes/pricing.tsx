import { createFileRoute } from "@tanstack/react-router";

const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Moving Prices & Hourly Rates | NewsomMovers Pensacola" },
    { name: "description", content: "See NewsomMovers published hourly moving-labor rates, minimums, example minimum totals and what to confirm before booking in Pensacola, Florida." },
  ] }),
  component: Pricing,
});

function Pricing() {
  return <main className="inner-page pricing-page">
    <header className="site-header">
      <a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a>
      <nav><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></nav>
      <a className="header-call" href={phone}>Call (850) 503-1865 ↗</a>
    </header>
    <section className="pricing-hero">
      <div className="eyebrow"><span /> STRAIGHTFORWARD MOVING-LABOR RATES · PENSACOLA, FL</div>
      <h1>Know the rate.<br /><em>Plan the move.</em></h1>
      <p>Our published prices are hourly labor rates. Choose the crew size that fits your move, then contact us to review the job details and confirm availability and the final estimate.</p>
      <a className="btn btn-blue" href="/contact">Request a moving estimate ↗</a>
    </section>
    <section className="pricing-rates-section">
      <div className="section-tag">CURRENT PUBLISHED HOURLY RATES</div>
      <div className="pricing-rate-grid">
        <article className="pricing-rate-card"><span>CREW OPTION 01</span><h2>2 movers</h2><strong>$98<small>/hour</small></strong><p className="minimum-label">2-hour minimum</p><div className="minimum-total"><small>Minimum labor total</small><b>$196</b></div><p>Based on the published hourly rate multiplied by the two-hour minimum.</p><a href="/contact">Ask about a 2-person crew ↗</a></article>
        <article className="pricing-rate-card featured"><span>CREW OPTION 02</span><h2>3 movers</h2><strong>$139<small>/hour</small></strong><p className="minimum-label">3-hour minimum</p><div className="minimum-total"><small>Minimum labor total</small><b>$417</b></div><p>Based on the published hourly rate multiplied by the three-hour minimum.</p><a href="/contact">Ask about a 3-person crew ↗</a></article>
        <article className="pricing-rate-card"><span>CREW OPTION 03</span><h2>4 movers</h2><strong>$179<small>/hour</small></strong><p className="minimum-label">4-hour minimum</p><div className="minimum-total"><small>Minimum labor total</small><b>$716</b></div><p>Based on the published hourly rate multiplied by the four-hour minimum.</p><a href="/contact">Ask about a 4-person crew ↗</a></article>
      </div>
      <p className="pricing-caveat">Minimum totals are calculations from the listed hourly rates and minimum hours. They are not a flat-rate quote or a guarantee of total job cost.</p>
    </section>
    <section className="specialty-pricing-section">
      <div className="specialty-pricing-copy">
        <div className="section-tag">INDIVIDUAL JOB PRICING</div>
        <h2>Specialty services <em>&amp; flat rates.</em></h2>
        <p>Some jobs are priced individually instead of by the standard hourly crew rates. Contact NewsomMovers for more details, availability, and a quote based on your specific job.</p>
        <a className="btn btn-blue" href={phone}>Call for specialty pricing ↗</a>
        <a className="specialty-contact-link" href="/contact">Or send us your job details ↗</a>
      </div>
      <div className="specialty-pricing-list">
        <article><span>01</span><div><h3>Pianos &amp; specialty pieces</h3><p>Special handling for unique, delicate, or oversized items.</p></div></article>
        <article><span>02</span><div><h3>Safes &amp; heavy items</h3><p>Discuss item size, weight, access, and handling requirements.</p></div></article>
        <article><span>03</span><div><h3>Emergency &amp; short-notice moves</h3><p>Ask about availability and pricing for urgent moving assistance.</p></div></article>
        <article><span>04</span><div><h3>Other specialty jobs</h3><p>Tell us what you need moved and we’ll review the details with you.</p></div></article>
        <div className="specialty-pricing-note"><b>CONTACT FOR MORE DETAILS</b><span>Every specialty job is reviewed individually. No flat rate is published until the job details are confirmed.</span></div>
      </div>
    </section>
    <section className="pricing-details">
      <div className="section-tag">WHAT THE PRICE MEANS</div>
      <h2>Clear expectations<br /><em>before moving day.</em></h2>
      <div className="pricing-detail-grid">
        <article><b>01</b><h3>Hourly labor</h3><p>The rates shown are for moving labor. Tell us whether you need loading, unloading, or both, and describe the property and items involved.</p></article>
        <article><b>02</b><h3>Minimum time applies</h3><p>The two-mover option has a two-hour minimum, the three-mover option has a three-hour minimum, and the four-mover option has a four-hour minimum. Ask us how additional time is calculated before confirming.</p></article>
        <article><b>03</b><h3>Bring your truck or container</h3><p>Our core service is the helping hands. Customers generally arrange the rental truck, trailer, or moving container needed for the move.</p></article>
        <article><b>04</b><h3>Specialty items need review</h3><p>Safes, pianos, oversized pieces, difficult access, stairs, and unusual handling needs must be discussed in advance. We will confirm whether the job is a fit and provide pricing details.</p></article>
        <article><b>05</b><h3>Urgent requests</h3><p>Emergency and short-notice requests depend on crew availability and job requirements. Call us to discuss timing and confirm any applicable pricing before work begins.</p></article>
        <article><b>06</b><h3>Confirm the full estimate</h3><p>Before booking, ask about the expected duration, crew size, minimum, billing increments, travel or other possible charges, and any special equipment or handling needs.</p></article>
      </div>
    </section>
    <section className="pricing-faq">
      <div><div className="section-tag">PRICING QUESTIONS</div><h2>Let's make the numbers<br /><em>easy to understand.</em></h2></div>
      <div className="pricing-faq-list">
        <article><h3>Is the minimum total the final price?</h3><p>No. It is the minimum labor amount calculated from the published rate and minimum hours. The final cost depends on the time and confirmed job details.</p></article>
        <article><h3>Do you provide the moving truck?</h3><p>Our main service is moving labor. Please arrange your truck, trailer, or container and let us know what you have when requesting an estimate.</p></article>
        <article><h3>Can you price a piano, safe, or emergency move online?</h3><p>Those jobs need an individual review. Call or use our Contact Us page so we can discuss the item, access, timing, crew needs, and pricing before accepting the job.</p></article>
        <article><h3>When is my move confirmed?</h3><p>A request or estimate inquiry is not a confirmed appointment. Your booking is confirmed only after NewsomMovers contacts you and agrees to the arrangements.</p></article>
      </div>
    </section>
    <section className="pricing-bottom"><div><div className="section-tag">READY FOR A CLEAR ESTIMATE?</div><h2>Your move.<br /><em>Our mission.</em></h2><p>Tell us what needs moving, where, and when. We'll talk through the right crew and next steps.</p></div><div className="pricing-actions"><a className="btn btn-blue" href="/contact">Contact Us ↗</a><a className="btn btn-outline" href={phone}>Call (850) 503-1865</a><a className="pricing-email" href={email}>newsommovers@gmail.com</a></div></section>
    <footer><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Pensacola, Florida</small></footer>
  </main>;
}
