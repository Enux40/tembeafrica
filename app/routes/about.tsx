import type { Route } from "./+types/about";
import { Link } from "react-router";
import { Header } from "~/components/header/header";
import { Badge } from "~/components/ui/badge/badge";
import styles from "./about.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About - TEMBEAFRICA" },
    {
      name: "description",
      content:
        "Learn about TEMBEAFRICA's trust-first approach to travel planning in East Africa. No bookings, just honest advice.",
    },
  ];
}

export default function About() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      
      <main className={styles.main}>
        <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>About TEMBEAFRICA</h1>
          <p className={styles.subtitle}>Planning-first, trust-first travel for East Africa</p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>What is TEMBEAFRICA?</h2>
          <p className={styles.text}>
            TEMBEAFRICA is a planning-only travel platform focused on helping you confidently plan trips across East
            Africa—specifically Kenya, Uganda, and Tanzania—before you book anything.
          </p>
          <p className={styles.text}>
            We believe the best trips start with honest information, not sales pressure. Our platform provides you with
            realistic expectations, fun facts, and practical advice to help you make informed decisions about where to
            go, when to visit, and what to expect.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>What we ARE</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}>A planning tool that helps you discover and research destinations</li>
            <li className={styles.listItem}>A source of honest, realistic information about East African travel</li>
            <li className={styles.listItem}>A platform that respects your time and intelligence</li>
            <li className={styles.listItem}>Free to use with no hidden agendas</li>
            <li className={styles.listItem}>Focused on helping you make confident decisions</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>What we are NOT</h2>
          <ul className={styles.notList}>
            <li className={styles.notListItem}>A booking platform—we don't sell flights, hotels, or tours</li>
            <li className={styles.notListItem}>An affiliate site pushing specific operators</li>
            <li className={styles.notListItem}>A review aggregator with fake or paid reviews</li>
            <li className={styles.notListItem}>A platform that hides costs or trade-offs</li>
            <li className={styles.notListItem}>Trying to rush you into decisions</li>
          </ul>
        </div>

        <div className={styles.section} style={{ background: "var(--color-accent-primary)", color: "white" }}>
          <h2 className={styles.sectionTitle} style={{ color: "white" }}>
            Public Beta
          </h2>
          <p className={styles.text} style={{ color: "white", opacity: 0.95 }}>
            TEMBEAFRICA is currently in public beta. We're actively improving our destination data, itinerary
            suggestions, and overall experience based on user feedback.
          </p>
          <p className={styles.text} style={{ color: "white", opacity: 0.95, marginBottom: 0 }}>
            If you notice any inaccuracies or have suggestions, we'd love to hear from you. Our goal is to build the
            most trustworthy planning resource for East Africa.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Trust-First Philosophy</h2>
          <p className={styles.text}>We believe travel planning should be calm, honest, and empowering. That means:</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>No hidden agendas:</strong> We don't earn commissions from bookings or recommendations
            </li>
            <li className={styles.listItem}>
              <strong>Honest trade-offs:</strong> Every destination has pros and cons—we tell you both
            </li>
            <li className={styles.listItem}>
              <strong>Realistic expectations:</strong> We won't oversell or hide the challenges
            </li>
            <li className={styles.listItem}>
              <strong>Your pace:</strong> Take your time to research and plan without pressure
            </li>
            <li className={styles.listItem}>
              <strong>Verified information:</strong> Our data comes from reliable sources and local knowledge
            </li>
          </ul>
        </div>

        <div className={styles.highlight}>
          <h3 className={styles.highlightTitle}>Future: Verified Local Partners</h3>
          <p className={styles.text}>
            In the future, we plan to connect travelers with verified local experts and operators—but only after you've
            completed your planning. Partners will never influence our destination rankings or recommendations, and
            you'll always initiate contact, not the other way around.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Expanding to Southern Africa</h2>
          <p className={styles.text}>
            While we currently focus on East Africa (Kenya, Uganda, Tanzania), our platform is designed to expand to
            Southern Africa in the future. We're building the foundation right, one region at a time.
          </p>
        </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerColumn}>
            <h3 className={styles.footerBrand}>
              TEMBE<span>AFRICA</span>
            </h3>
            <p className={styles.footerDescription}>
              Plan your East Africa adventure with confidence. No bookings, no
              pressure—just honest planning.
            </p>
          </div>
          <div className={styles.footerColumn}>
            <h4 className={styles.footerHeading}>Explore</h4>
            <nav className={styles.footerNav}>
              <Link to="/explore" className={styles.footerLink}>
                Destinations
              </Link>
              <Link to="/itinerary" className={styles.footerLink}>
                Build Itinerary
              </Link>
              <Link to="/about" className={styles.footerLink}>
                About Us
              </Link>
            </nav>
          </div>
          <div className={styles.footerColumn}>
            <h4 className={styles.footerHeading}>Public Beta</h4>
            <p className={styles.footerBeta}>
              TEMBEAFRICA is in public beta. We're constantly improving based on
              traveler feedback.
            </p>
            <Badge variant="secondary" className={styles.betaBadge}>
              Beta
            </Badge>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © 2026 TEMBEAFRICA. Planning-first travel for East Africa.
          </p>
        </div>
      </footer>
    </div>
  );
}
