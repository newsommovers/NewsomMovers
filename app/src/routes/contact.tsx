import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact NewsomMovers | Request Moving Help in Pensacola" },
    { name: "description", content: "Contact NewsomMovers by phone, email or moving-help request form. Serving Pensacola and surrounding regional areas." },
  ] }),
  component: Contact,
});

function Contact() {
  const [prepared, setPrepared] = useState(false);
  return <main className="inner-page contact-page">
    <header className="site-header">
      <a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a>
      <nav><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></nav>
      <a className="header-call" href={phone}>Call (850) 503-1865 ↗</a>
    </header>
    <section className="contact-hero"><div className="eyebrow"><span /> FAMILY OWNED AND OPERATED · PENSACOLA, FL</div><h1>Let's talk<br /><em>about your move.</em></h1><p>Tell us what you need, when you need it, and how we can reach you. We'll follow up to discuss the details and availability.</p><div className="contact-direct"><a href={phone}>Call (850) 503-1865 ↗</a><a href={email}>newsommovers@gmail.com ↗</a><a href="https://www.facebook.com/profile.php?id=61596267396706" target="_blank" rel="noreferrer">Message us on Facebook ↗</a></div></section>
    <section className="contact-main"><div className="contact-info"><div className="section-tag">HOW TO REACH US</div><h2>Real people.<br /><em>Clear communication.</em></h2><p>NewsomMovers provides moving labor in Pensacola and surrounding regional areas. For urgent requests, calling is the fastest way to reach us.</p><div className="contact-info-card"><b>PHONE</b><a href={phone}>(850) 503-1865</a></div><div className="contact-info-card"><b>EMAIL</b><a href={email}>newsommovers@gmail.com</a></div><div className="contact-info-card"><b>BUSINESS HOURS</b><span>Monday–Friday · 8:00 AM–5:00 PM</span><span>Saturday · 9:00 AM–4:30 PM</span><span>Sunday · Closed</span></div><div className="contact-info-card"><b>SOCIAL</b><a href="https://www.facebook.com/profile.php?id=61596267396706" target="_blank" rel="noreferrer">NewsomMovers on Facebook ↗</a></div></div>
      <form className="contact-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const labels: Record<string,string> = { name: "Name", phone: "Callback number", email: "Email", service: "Type of help", date: "Preferred date/time", location: "Pickup / job location", details: "Move details" }; const lines = Array.from(data.entries()).map(([key,value]) => `${labels[key] || key}: ${value || "Not provided"}`); const body = ["NEWSOMMOVERS — CONTACT / MOVING HELP REQUEST", "", ...lines, "", "I understand this is an inquiry and not a confirmed booking."].join("\n"); window.location.href = `mailto:newsommovers@gmail.com?subject=${encodeURIComponent("NewsomMovers — Moving Help Request")}&body=${encodeURIComponent(body)}`; setPrepared(true); }}>
        <div className="form-title">SEND A MOVING-HELP REQUEST <span>WE'LL FOLLOW UP</span></div>
        {prepared ? <div className="form-success"><b>Your message is prepared.</b><p>Your email app should open with the request details. Review the message and press Send to deliver it. If your email app did not open, call us directly.</p><a className="btn btn-blue" href={phone}>Call NewsomMovers ↗</a></div> : <>
          <div className="form-row"><label>Full name<input name="name" required autoComplete="name" placeholder="Your name" /></label><label>Phone number<input name="phone" required type="tel" autoComplete="tel" placeholder="(###) ###-####" /></label></div>
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
          <label>What kind of help do you need?<select name="service" defaultValue="Loading / unloading"><option>Loading / unloading</option><option>House or apartment move</option><option>Storage unit move</option><option>Truck, trailer or U-Box</option><option>Emergency moving assistance</option><option>Safe, piano or specialty item</option><option>Furniture moving / rearranging</option><option>Other — please contact me</option></select></label>
          <div className="form-row"><label>Preferred date / time<input name="date" placeholder="Your preferred date and time" /></label><label>Pickup / job location<input name="location" placeholder="City or general area" /></label></div>
          <label>Tell us about your move<textarea name="details" rows={5} placeholder="What needs moving, approximate size, stairs or access details, crew preference, and anything else we should know." /></label>
          <button className="btn btn-blue submit" type="submit">Prepare my message ↗</button><small className="form-disclaimer">This form opens your email app with your details. It does not store or send the message automatically. Your request is not a confirmed booking until NewsomMovers contacts you.</small>
        </>}
      </form>
    </section>
    <section className="contact-bottom"><div><div className="section-tag">NEED HELP RIGHT AWAY?</div><h2>For urgent moves,<br /><em>please call us.</em></h2><p>Emergency requests depend on crew availability and job requirements.</p></div><a className="btn btn-blue" href="/emergency">Emergency moving request ↗</a></section>
    <footer><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Pensacola, Florida</small></footer>
  </main>;
}
