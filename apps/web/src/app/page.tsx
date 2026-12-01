import Image from "next/image";

const cards = [
  ["Merchant payments", "Partner-powered UPI checkout and QR flows. Live collection is not enabled."],
  ["MAYA wallet", "A wallet interface foundation for receiving and tracking supported assets."],
  ["Merchant dashboard", "A future home for orders, settlement reports, refunds and reconciliation."]
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="/">
          <Image src="/maya-coin-logo.png" alt="MAYA COIN logo" width={48} height={48} priority />
          <span>MAYA <b>COIN</b></span>
        </a>
        <a className="navLink" href="#platform">Explore platform</a>
      </nav>

      <section className="hero">
        <div className="eyebrow">THE MAYA COIN ECOSYSTEM</div>
        <h1>Digital value.<br /><span>Designed for trust.</span></h1>
        <p className="intro">
          A connected platform foundation for merchant payments, digital wallets and the
          MAYA ecosystem — built to integrate with authorised payment partners.
        </p>
        <div className="actions">
          <a className="button primary" href="#platform">Explore the platform</a>
          <a className="button secondary" href="http://localhost:8080/health">API status</a>
        </div>
        <div className="status"><i /> Development environment · Live payments disabled</div>
      </section>

      <section id="platform" className="grid">
        {cards.map(([title, body], i) => (
          <article className="card" key={title}>
            <div className="number">0{i + 1}</div>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <footer>© {new Date().getFullYear()} MAYA COIN · Built for responsible development</footer>
    </main>
  );
}
