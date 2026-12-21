import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const phone = "tel:+18505031865";
const email = "mailto:newsommovers@gmail.com";
const logo = "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lx39YT0CKXfeKTsZPLKN0EpvNq/594e8547-8c74-4bfe-9279-7e35518ecc88.png";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency Moving Request | NewsomMovers Pensacola" },
      { name: "description", content: "Request urgent or emergency moving assistance from NewsomMovers in Pensacola. Share only the information needed for safe, professional moving support." },
    ],
  }),
  component: EmergencyRequest,
});

function EmergencyRequest() {
  const [prepared, setPrepared] = useState(false);
  return (
    <main className="inner-page emergency-page">
      <header className="site-header">
        <a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a>
        <nav><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></nav>
        <a className="header-call" href={phone}>Call (850) 503-1865 ↗</a>
      </header>

      <section className="emergency-hero">
        <div className="eyebrow"><span /> URGENT MOVING ASSISTANCE · PENSACOLA, FL</div>
        <h1>When it can't<br /><em>wait.</em></h1>
        <p>If your move is urgent, tell us what you need and when you need help. We'll review the details, assess availability and contact you as quickly as possible.</p>
        <div className="emergency-actions"><a className="btn btn-blue" href={phone}>Call now · (850) 503-1865 ↗</a><a className="btn btn-outline" href="#emergency-form">Send emergency request ↓</a></div>
        <div className="emergency-alert"><b>Immediate danger or medical emergency?</b><span>Call 911 or the appropriate emergency service first. NewsomMovers is a moving service, not an emergency-response agency.</span></div>
      </section>

      <section className="emergency-form-section" id="emergency-form">
        <div className="emergency-form-intro">
          <div className="section-tag">CONFIDENTIAL REQUEST · SHARE ONLY WHAT YOU CHOOSE</div>
          <h2>Tell us what<br /><em>we need to know.</em></h2>
          <p>You are not required to explain your entire situation. All questions are voluntary except your contact details, which help us respond. We only ask for enough information to understand the move and help our team prepare to handle it safely and professionally.</p>
          <div className="emergency-contact-card"><b>NEED TO SPEAK WITH SOMEONE?</b><a href={phone}>☎ &nbsp;(850) 503-1865</a><a href={email}>✉ &nbsp;newsommovers@gmail.com</a><small>For the fastest response to an urgent request, please call.</small></div>
        </div>

        <form className="emergency-form" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const labels: Record<string, string> = {
            name: "Name", phone: "Best callback number", email: "Email", location: "Current/pickup address or area", destination: "Destination/drop-off address or area", nature: "Nature of emergency", when: "When services are required", danger: "Potential safety concerns", speed: "How quickly the move is needed", exact: "Required arrival time", inventory: "Items to move / items staying behind", access: "Access, stairs, parking or other details", callback: "Best way/time to contact",
          };
          const lines = Array.from(data.entries()).map(([key, value]) => `${labels[key] || key}: ${value || "Not provided"}`);
          const body = ["EMERGENCY MOVING REQUEST", "", ...lines, "", "I understand this is a request only and is not a confirmed appointment."].join("\n");
          window.location.href = `mailto:newsommovers@gmail.com?subject=${encodeURIComponent("URGENT — Emergency Moving Request")}&body=${encodeURIComponent(body)}`;
          setPrepared(true);
        }}>
          <div className="form-title">EMERGENCY CONTACT & REQUEST DETAILS <span>CONFIDENTIAL</span></div>
          {prepared ? <div className="form-success"><b>Your request is prepared.</b><p>Your email app should open with the details. Please press Send to deliver it to NewsomMovers. If your email app did not open or your situation is urgent, call us directly.</p><a className="btn btn-blue" href={phone}>Call NewsomMovers ↗</a></div> : <>
            <div className="emergency-form-block"><h3>01 / Your contact information</h3>
              <div className="form-row"><label>Full name<input name="name" required autoComplete="name" placeholder="Your name" /></label><label>Best callback number<input name="phone" required type="tel" autoComplete="tel" placeholder="(###) ###-####" /></label></div>
              <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Best way/time to contact<select name="callback" defaultValue="Phone call"><option>Phone call</option><option>Text message</option><option>Email</option><option>Any method available</option></select></label></div>
              <div className="form-row"><label>Current / pick-up address or area<input name="location" placeholder="Street, city or general area" /></label><label>Destination / drop-off address or area<input name="destination" placeholder="Street, city or general area" /></label></div>
            </div>
            <div className="emergency-form-block"><h3>02 / Understanding the emergency</h3>
              <label>1. What is the nature of your emergency?<textarea name="nature" rows={4} placeholder="Share only what you feel comfortable sharing. A brief description is enough." /></label>
              <div className="form-row"><label>2. When do you require services?<select name="when" defaultValue="As soon as possible"><option>As soon as possible</option><option>Today</option><option>Within 24 hours</option><option>Within 48 hours</option><option>Within 3–7 days</option><option>Specific date / time (explain below)</option></select></label><label>4. How fast do you need our team to have you moved?<select name="speed" defaultValue="As soon as a team is available"><option>Immediately / emergency response requested</option><option>Within a few hours</option><option>By the end of today</option><option>Within 24 hours</option><option>Within 48 hours</option><option>Flexible, but time-sensitive</option></select></label></div>
              <label>3. Is there anything we should know before arriving that may create a dangerous situation for you or our team?<textarea name="danger" rows={4} placeholder="For example: unsafe access, aggressive animals, damaged stairs, hazards, conflict at the property, or other safety concerns. Do not put yourself at risk to answer." /></label>
              <label>5. Is there a specific time you need our team to arrive? If yes, specify the exact time.<input name="exact" placeholder="Date and exact arrival time, or write ‘No specific time’" /></label>
            </div>
            <div className="emergency-form-block"><h3>03 / What needs to be moved?</h3>
              <label>6. If items are staying behind or belongings are being separated from another person's, list everything our team needs to move. Be as detailed as you can so no time is wasted.<textarea name="inventory" rows={7} placeholder="List furniture, rooms, boxes, bags, appliances, specialty items (such as safes or pianos), and clearly identify anything that must NOT be moved. Add quantities when possible." /></label>
              <label>Anything else we should know about access, stairs, elevators, parking, pets, or the property?<textarea name="access" rows={4} placeholder="Optional details that will help the crew prepare." /></label>
            </div>
            <div className="privacy-note"><b>YOUR PRIVACY MATTERS</b><p>All information you choose to provide will be treated as confidential and used only to evaluate, coordinate and safely carry out your moving request. Details will be shared only with NewsomMovers personnel who need them to respond to the request. You do not have to disclose your full personal situation. Please share only what you are comfortable sharing and what is necessary for our team to prepare.</p><small>This form prepares an email on your device; it does not store or transmit the information until you send that email. Email may not be fully secure. Do not include passwords, financial account details or other highly sensitive information.</small></div>
            <label className="emergency-consent"><input type="checkbox" required /> <span>I understand this is an emergency service request, not a confirmed booking. NewsomMovers must contact me to confirm availability and arrangements.</span></label>
            <button className="btn btn-blue submit" type="submit">Prepare emergency request <span>→</span></button>
            <small className="form-disclaimer">Your email app will open with your answers addressed to NewsomMovers. Review the message and press Send. For immediate assistance, call (850) 503-1865.</small>
          </>}
        </form>
      </section>
      <section className="emergency-bottom"><div><div className="section-tag">HERE WHEN YOU NEED A HAND</div><h2>Your move.<br /><em>Our mission.</em></h2><p>Family owned and operated. Serving Pensacola and surrounding regional areas.</p></div><div className="emergency-bottom-actions"><a className="btn btn-blue" href={phone}>Call (850) 503-1865 ↗</a><a className="btn btn-outline" href={email}>Email NewsomMovers ↗</a></div></section>
      <footer><a className="brand" href="/"><img className="brand-logo" src={logo} alt="NewsomMovers logo" /></a><div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/emergency">Emergency Help</a><a href="/reviews">Reviews</a><a href="/let-our-work-speak">Our Work</a><a href="/get-to-know-us">Get to Know Us</a><a href="/contact">Contact Us</a></div><div className="footer-contact"><a href={phone}>(850) 503-1865</a><a href={email}>newsommovers@gmail.com</a></div><div className="footer-family-message"><p>At NewsomMovers, family is more than where we come from — it is how we do business. We believe in showing up with honesty, respect, hard work, and genuine care for every customer. We do what we do because every move carries someone's memories, milestones, and next chapter. Thank you for trusting our family to help yours.</p><strong>Bringing Family Values Back Into The Workplace</strong></div><small>© {new Date().getFullYear()} NewsomMovers · Pensacola, Florida</small></footer>
    </main>
  );
}
