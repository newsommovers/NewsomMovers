import { createFileRoute } from "@tanstack/react-router";

const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const facebook = "https://www.facebook.com/profile.php?id=61596267396706";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";
const crewPhoto = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/f79c0a9b-d1d7-4192-ad9c-2500c3d434fc.jpg";

const values = [
  { word: "Family", mark: "01", meaning: "We treat people with the care and consideration we'd want for our own family. Moving is personal, and every home and belonging deserves thoughtful attention.", inAction: "A friendly conversation, patience with questions, and care for the people behind every move." },
  { word: "Faith", mark: "02", meaning: "Faith guides the way we approach our work: with hope, purpose, gratitude, and a commitment to doing right by others.", inAction: "Showing up with a positive attitude, keeping perspective, and leading with compassion." },
  { word: "Trust", mark: "03", meaning: "Trust is earned through honest communication, clear expectations, and following through on what we say.", inAction: "Discussing your needs, rates, timing, and job details openly before the work begins." },
  { word: "Respect", mark: "04", meaning: "Respect means valuing every customer, every home, every item, and every person we work alongside.", inAction: "Listening carefully, being considerate of your space, and treating belongings thoughtfully." },
  { word: "Honor", mark: "05", meaning: "Honor means taking pride in our word and our work, and choosing what is right even when no one is watching.", inAction: "Taking responsibility, being dependable, and approaching each job with pride." },
  { word: "Integrity", mark: "06", meaning: "Integrity is doing the right thing consistently, being truthful, and standing behind the way we conduct business.", inAction: "Being straightforward about what we can do, what a job requires, and what you can expect." },
];

export const Route = createFileRoute("/get-to-know-us")({
  head: () => ({ meta: [
    { title: "Get to Know NewsomMovers | Family Owned for 16+ Years" },
    { name: "description", content: "Get to know NewsomMovers: family owned and operated for over 16 years, guided by Family, Faith, Trust, Respect, Honor and Integrity. Your Move, Our Mission." },
  ] }),
  component: GetToKnowUs,
});

function GetToKnowUs() {
  return <main className="inner-page know-page">
    <header className="site-header"><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us" aria-current="page">Get to Know Us</a><a href="/contact">Contact Us</a></nav><a className="header-call" href={phone}>Call (850) 503-1865 ↗</a></header>

    <section className="know-hero">
      <div className="know-hero-copy"><div className="eyebrow"><span /> FAMILY OWNED · PEOPLE FIRST</div>
        <div className="know-years"><strong>16+</strong><span>YEARS<br/>FAMILY OWNED<br/>& OPERATED</span></div>
        <h1>GET TO KNOW<br/><em>NEWSOMMOVERS.</em></h1>
        <p>More than moving help. We're a family-owned and operated business built on values that matter — and a mission to make moving day easier for our neighbors.</p>
        <a className="nm-primary" href="#our-story">MEET THE FAMILY BUSINESS <b>↓</b></a>
      </div>
      <div className="know-hero-art"><div className="know-photo-frame"><img src={crewPhoto} alt="NewsomMovers truck on a real moving job"/><div className="know-photo-stamp">FAMILY OWNED<br/><b>16+ YEARS</b></div></div><div className="know-logo-seal"><img src={logo} alt="NewsomMovers — Your Move, Our Mission"/></div></div>
      <div className="know-hero-ribbon">GOOD PEOPLE <i>·</i> HONEST WORK <i>·</i> A FAMILY COMMITMENT</div>
    </section>

    <section className="know-story" id="our-story">
      <div className="know-story-aside"><span className="know-section-tag">OUR STORY</span><div className="know-big-number">16<span>+</span></div><b>YEARS OF FAMILY OWNERSHIP</b><p>Family owned and operated for over 16 years.</p></div>
      <div className="know-story-copy"><span className="know-section-tag">A LITTLE ABOUT US</span><h2>WE'RE HERE TO<br/><em>MAKE MOVING EASIER.</em></h2>
        <p>NewsomMovers is a family-owned and operated moving labor company with over 16 years of family-business experience. We believe moving help should feel personal, dependable, and straightforward — because behind every move is a person, a family, and a new chapter.</p>
        <p>Based in Pensacola, Florida, we help customers with the hands-on work of loading and unloading houses, apartments, storage facilities, U-Boxes, trucks, and trailers. We also welcome conversations about urgent moves, furniture rearranging, and specialty pieces such as safes and pianos. Specialty jobs are reviewed in advance so we can discuss the requirements and whether the job is a fit.</p>
        <p>Our job is to bring the helping hands. We work to bring care, clear communication, and a family-business mindset to every customer interaction.</p>
        <div className="know-motto"><span>OUR MOTTO</span><strong>“Your Move, Our Mission.”</strong><small>It's more than a line. It's the promise behind how we approach the work.</small></div>
      </div>
    </section>

    <section className="know-team" id="know-your-movers">
      <div className="know-team-heading">
        <span className="know-section-tag">THE PEOPLE BEHIND THE MOVE</span>
        <h2>KNOW YOUR <em>MOVERS.</em></h2>
        <p>Get to know the people who bring the helping hands. We’re adding each team member’s photo, role, and a little about them here — check back as we introduce the crew.</p>
      </div>
      <div className="know-team-grid">
        {[1, 2, 3, 4].map((member) => <article className="know-team-card" key={member}>
          <div className="know-team-photo" aria-label={`Team member ${member} photo placeholder`}>
            <span className="know-team-initials">NM</span>
            <small>TEAM PHOTO COMING SOON</small>
          </div>
          <div className="know-team-info"><span>NEWSOMMOVERS CREW</span><h3>TEAM MEMBER {String(member).padStart(2, "0")}</h3><b>Moving Team</b><p>A little introduction and background will be added here.</p></div>
        </article>)}
      </div>
    </section>

    <section className="know-values">
      <div className="know-values-head"><span className="know-section-tag">THE WORDS WE LIVE BY</span><h2>OUR VALUES.<br/><em>OUR WAY OF WORKING.</em></h2><p>Six simple words. A big part of who we are. Tap each value to discover what it means to us and how it shows up in the way we serve.</p><div className="know-tap-hint"><span>↓</span> TAP A VALUE TO UNLOCK ITS MEANING</div></div>
      <div className="know-value-grid">{values.map((value) => <details className="know-value-card" key={value.word}>
        <summary><span className="know-value-mark">{value.mark}</span><strong>{value.word}</strong><span className="know-value-plus" aria-hidden="true">+</span><small>REVEAL DEFINITION</small></summary>
        <div className="know-value-detail"><p>{value.meaning}</p><b>WHAT IT LOOKS LIKE</b><p>{value.inAction}</p></div>
      </details>)}</div>
    </section>

    <section className="know-promise"><div className="know-promise-seal"><img src={logo} alt="NewsomMovers brand logo"/></div><div><span className="know-section-tag">THE NEWSOMMOVERS PROMISE</span><h2>PEOPLE FIRST.<br/><em>EVERY MOVE.</em></h2><p>Whether you're moving across town, loading a storage unit, or facing a last-minute change of plans, we'll talk through what you need and how we may be able to help.</p><strong>“Your Move, Our Mission.”</strong></div><div className="know-promise-actions"><a href={phone}>CALL (850) 503-1865 ↗</a><a href="/contact">CONTACT OUR TEAM ↗</a><a href={facebook} target="_blank" rel="noreferrer">FOLLOW US ON FACEBOOK ↗</a></div></section>

    <footer className="nm-footer"><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo"/></a><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a><a href={facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Family Owned and Operated for Over 16 Years · Pensacola, Florida</small></footer>
  </main>;
}
