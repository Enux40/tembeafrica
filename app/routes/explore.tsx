import type { Route } from "./+types/explore";
import { Link } from "react-router";
import { Header } from "~/components/header/header";
import { DestinationCard } from "~/components/destination-card/destination-card";
import { destinations } from "~/data/destinations";
import { Badge } from "~/components/ui/badge/badge";
import styles from "./explore.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Explore Destinations - TEMBEAFRICA" },
    {
      name: "description",
      content:
        "Discover amazing destinations across Kenya, Uganda, and Tanzania. From safaris to beaches to mountain treks.",
    },
  ];
}

export default function Explore() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>Explore East Africa</h1>
            <p className={styles.subtitle}>Swipe through destinations and find your next adventure</p>
          </div>

          <div className={styles.grid}>
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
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
