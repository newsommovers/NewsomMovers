import { createFileRoute } from "@tanstack/react-router";

const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const facebook = "https://www.facebook.com/profile.php?id=61596267396706";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";
const albums = [
  {
    id: "job-photo-01",
    date: "NOVEMBER 30, 2026 · MOVING / WORK DATE",
    title: "On the Move",
    description: "NewsomMovers work completed on November 30, 2026.",
    photos: ["https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/f79c0a9b-d1d7-4192-ad9c-2500c3d434fc.jpg"],
  },
  {
    id: "job-photo-02",
    date: "NOVEMBER 26, 2026 · MOVING / WORK DATE",
    title: "Loading & Moving Help",
    description: "NewsomMovers work completed on November 26, 2026.",
    photos: ["https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/15d0c0e3-03d9-4708-b32e-eea0a2203ce5.jpg"],
  },
];

const additionalWorkPhotos = [
  "/assets/newsommovers-work/nextdoor-05.jpg",
  "/assets/newsommovers-work/nextdoor-07.jpg",
  "/assets/newsommovers-work/nextdoor-08.jpg",
  "/assets/newsommovers-work/nextdoor-09.jpg",
  "/assets/newsommovers-work/nextdoor-10.jpg",
];

export const Route = createFileRoute("/let-our-work-speak")({
  head: () => ({ meta: [
    { title: "Let Our Work Speak | NewsomMovers" },
    { name: "description", content: "See real NewsomMovers work photos and videos, organized into job albums. Your Move, Our Mission." },
  ] }),
  component: WorkGallery,
});

function WorkGallery() {
  return <main className="inner-page work-page">
    <header className="site-header"><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak" aria-current="page">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></nav><a className="header-call" href={phone}>Call (850) 503-1865 ↗</a></header>

    <section className="work-hero">
      <span className="know-section-tag">REAL JOBS · REAL PEOPLE · REAL WORK</span>
      <h1>LET OUR WORK<br/><em>SPEAK.</em></h1>
      <div className="work-completed">COMPLETED SUCCESSFULLY</div>
      <p>Every move has a story. Take a look at the hands-on work, care, and effort our crew brings to moving day.</p>
      <div className="work-hero-bottom"><span>NEWSOMMOVERS · PENSACOLA, FLORIDA</span><a href={phone}>NEED A HAND? CALL US ↗</a></div>
    </section>

    <section className="work-albums">
      <div className="work-albums-heading"><div><span className="know-section-tag">THE WORK SPEAKS FOR ITSELF</span><h2>OUR JOB <em>ALBUMS.</em></h2></div><p>The dated albums show the moving and work dates. Additional job photos appear below in a simple gallery.</p></div>
      <div className="work-album-grid">{albums.map((album) => <article className="work-album" key={album.id}>
        <div className="work-album-date">{album.date}</div>
        <div className="work-album-media">{album.photos.map((photo, index) => <a className="work-photo" href={photo} target="_blank" rel="noreferrer" key={photo}><img src={photo} alt={`${album.title} — NewsomMovers job photo ${index + 1}`} loading="lazy"/><span>VIEW PHOTO ↗</span></a>)}</div>
        <div className="work-album-copy"><span>NEWSOMMOVERS JOB FILE</span><h3>{album.title}</h3><p>{album.description}</p><b>COMPLETED SUCCESSFULLY</b></div>
      </article>)}</div>
      <section className="work-more-gallery" aria-labelledby="more-work-heading">
        <div className="work-albums-heading"><div><span className="know-section-tag">MORE REAL JOB PHOTOS</span><h2 id="more-work-heading">THE WORK <em>GALLERY.</em></h2></div><p>More examples of the hands-on moving, loading, and unloading work we do.</p></div>
        <div className="work-album-media">{additionalWorkPhotos.map((photo, index) => <a className="work-photo" href={photo} target="_blank" rel="noreferrer" key={photo}><img src={photo} alt={`NewsomMovers work photo ${index + 1}`} loading="lazy"/><span>VIEW PHOTO ↗</span></a>)}</div>
      </section>
      <div className="work-gallery-note"><strong>MORE JOBS. MORE MEMORIES.</strong><p>We will continue adding real photos of completed moving work as they become available.</p><a href={facebook} target="_blank" rel="noreferrer">SEE OUR FACEBOOK PAGE ↗</a></div>
    </section>

    <section className="work-video-callout"><div><span className="know-section-tag">HAVE A JOB IN MIND?</span><h2>LET'S MAKE<br/><em>YOUR MOVE NEXT.</em></h2><p>Tell us what you need moved, loaded, or unloaded. We'll talk through the details and how our team may be able to help.</p></div><div className="work-video-actions"><a href={phone}>CALL (850) 503-1865 ↗</a><a href="/contact">REQUEST MOVING HELP ↗</a><a href={email}>EMAIL NEWSOMMOVERS ↗</a></div></section>

    <footer className="nm-footer"><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo"/></a><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a><a href={facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Your Move, Our Mission. · Pensacola, Florida</small></footer>
  </main>;
}
