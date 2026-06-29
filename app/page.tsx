import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";

const problems = [
  {
    icon: "1",
    title: "Unclear pricing",
    text: "Many customers do not know the final cost until after the laundry is completed.",
  },
  {
    icon: "2",
    title: "No tracking",
    text: "Customers often have to call repeatedly to know whether clothes are ready.",
  },
  {
    icon: "3",
    title: "Trust issues",
    text: "People worry about missing clothes, poor washing, late delivery, and unverified vendors.",
  },
  {
    icon: "4",
    title: "Manual operations",
    text: "Laundry businesses still manage orders, payments, and customer communication manually.",
  },
];

const features = [
  {
    icon: "✓",
    title: "Verified laundry vendors",
    text: "LaundryLink will onboard trusted vendors and give customers more confidence before placing orders.",
  },
  {
    icon: "₦",
    title: "Transparent pricing",
    text: "Customers will be able to see estimated pricing before confirming a laundry request.",
  },
  {
    icon: "↗",
    title: "Pickup and delivery",
    text: "Users can request laundry pickup and delivery instead of moving around to find a laundry shop.",
  },
  {
    icon: "●",
    title: "Order tracking",
    text: "Customers will follow order progress from booking to pickup, washing, readiness, and delivery.",
  },
  {
    icon: "★",
    title: "Reviews and ratings",
    text: "Customers can rate vendors after completed orders, helping the best laundry businesses stand out.",
  },
  {
    icon: "🔒",
    title: "Secure payments",
    text: "Payments will be verified properly before an order is treated as paid, protecting users and vendors.",
  },
];

const footerLinks = [
  { label: "Instagram", href: "https://instagram.com/laundrylink", external: true },
  { label: "X", href: "https://x.com/laundrylink", external: true },
  { label: "Facebook", href: "https://facebook.com/laundrylink", external: true },
  { label: "LinkedIn", href: "https://linkedin.com/company/laundrylink", external: true },
  { label: "Email", href: "mailto:hello@laundrylink.com", external: false },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          <a href="#" className="brand" aria-label="LaundryLink home">
            <Image
              src="/laundrylink-logo.png"
              alt="LaundryLink"
              width={1753}
              height={412}
              priority
              style={{ height: "auto" }}
            />
          </a>

          <div className="nav-links">
            <a href="#problem">Problem</a>
            <a href="#solution">Solution</a>
            <a href="#how">How it works</a>
            <a href="#waitlist" className="nav-cta">
              Join waitlist
            </a>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div>
          <div className="badge">
            <span className="badge-dot" />
            Coming soon
          </div>

          <h1>
            Laundry made <span className="gradient-text">effortless.</span>
          </h1>

          <p className="hero-copy">
            LaundryLink is building a trusted platform that connects customers with verified
            laundry and dry-cleaning vendors for easy booking, pickup, delivery, secure payment,
            and order tracking.
          </p>

          <div className="hero-actions">
            <a href="#waitlist" className="primary-btn">
              Join the waitlist
            </a>
            <a href="#solution" className="secondary-btn">
              See what we are building
            </a>
          </div>

          <div className="hero-stats" aria-label="LaundryLink early focus">
            <div className="stat-card">
              <strong>Customers</strong>
              <span>Book and track laundry with confidence</span>
            </div>
            <div className="stat-card">
              <strong>Vendors</strong>
              <span>Receive orders and grow online</span>
            </div>
            <div className="stat-card">
              <strong>Admins</strong>
              <span>Monitor quality, trust, and payments</span>
            </div>
          </div>
        </div>

        <div id="waitlist">
          <WaitlistForm />
        </div>
      </section>

      <section className="section" id="problem">
        <div className="section-heading">
          <span className="eyebrow">The problem</span>
          <h2>Laundry should not be stressful, but today it often is.</h2>
          <p>
            Customers want convenience and trust. Laundry businesses want visibility and better
            order management. LaundryLink is being built to connect both sides properly.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((item) => (
            <article className="card" key={item.title}>
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="solution">
        <div className="section-heading">
          <span className="eyebrow">Our solution</span>
          <h2>Book. Track. Clean. Delivered.</h2>
          <p>
            LaundryLink will help users discover verified laundry vendors, request services,
            schedule pickup, pay securely, track progress, and receive updates in one place.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((item) => (
            <article className="card" key={item.title}>
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="how">
        <div className="how-it-works">
          <span className="eyebrow">How it will work</span>
          <h2>One simple flow from dirty clothes to clean delivery.</h2>

          <div className="steps">
            <div className="step">
              <span>1</span>
              <h3>Book</h3>
              <p>Select a service, add laundry items, pickup details, and preferred time.</p>
            </div>

            <div className="step">
              <span>2</span>
              <h3>Match</h3>
              <p>Choose or get matched with a verified laundry vendor in your service area.</p>
            </div>

            <div className="step">
              <span>3</span>
              <h3>Track</h3>
              <p>Follow progress from accepted to picked up, washing, ready, and delivery.</p>
            </div>

            <div className="step">
              <span>4</span>
              <h3>Review</h3>
              <p>Receive your clothes, view receipt, and rate your laundry experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="audience">
        <div className="section-heading">
          <span className="eyebrow">Who it is for</span>
          <h2>Built for customers and laundry businesses.</h2>
        </div>

        <div className="audience-grid">
          <article className="card">
            <h3>For customers</h3>
            <p>
              LaundryLink will help busy people, students, workers, and families request laundry
              services without stress.
            </p>
            <ul>
              <li>Online booking and pickup requests</li>
              <li>Transparent service pricing</li>
              <li>Order status updates</li>
              <li>Reviews, receipts, and complaint support</li>
            </ul>
          </article>

          <article className="card">
            <h3>For vendors</h3>
            <p>
              LaundryLink will help laundry and dry-cleaning businesses get discovered, receive
              orders, and manage customer requests more professionally.
            </p>
            <ul>
              <li>Vendor profile and verification</li>
              <li>Order management dashboard</li>
              <li>Service and price management</li>
              <li>Earnings visibility and customer reviews</li>
            </ul>
          </article>
        </div>

        <div className="launch-strip">
          <div>
            <h3>Want to be part of the first launch?</h3>
            <p>
              Join the waitlist as a customer, vendor, supporter, or early partner. We will contact
              early members first when LaundryLink launches.
            </p>
          </div>
          <a className="primary-btn" href="#waitlist">
            Join now
          </a>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">Trust and safety</span>
          <h2>Designed to make laundry services more reliable.</h2>
          <p>
            LaundryLink is not just a listing page. The goal is to build trust through vendor
            verification, order records, payments, reviews, receipts, and support.
          </p>
        </div>

        <div className="faq-grid">
          <article className="card">
            <h3>Will vendors be verified?</h3>
            <p>
              Yes. Laundry vendors will submit business details and will need approval before
              operating fully on the platform.
            </p>
          </article>

          <article className="card">
            <h3>Will customers track orders?</h3>
            <p>
              Yes. Order tracking is one of the core features being planned for the full platform.
            </p>
          </article>

          <article className="card">
            <h3>Can vendors join early?</h3>
            <p>
              Yes. Laundry businesses and dry cleaners can join the waitlist as vendors and will
              be contacted for onboarding.
            </p>
          </article>

          <article className="card">
            <h3>Is this available now?</h3>
            <p>
              LaundryLink is currently in the awareness and early waitlist stage. Early users will
              receive updates before launch.
            </p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Image
              src="/laundrylink-logo.png"
              alt="LaundryLink"
              width={1753}
              height={412}
              className="footer-logo"
              style={{ height: "auto" }}
            />
            <p>Book. Track. Clean. Delivered.</p>
          </div>

          <div className="footer-contact">
            <p>Follow LaundryLink or send us a message.</p>
            <div className="footer-actions" aria-label="LaundryLink social and email links">
              {footerLinks.map((link) => (
                <a
                  className="footer-action"
                  href={link.href}
                  key={link.label}
                  rel={link.external ? "noreferrer" : undefined}
                  target={link.external ? "_blank" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="footer-links">
              <a href="#waitlist">Join waitlist</a>
              <a href="#solution">About</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
