import { useParams, Link } from "react-router";
import type { Route } from "./+types/destination.$id";
import { Header } from "~/components/header/header";
import { Button } from "~/components/ui/button/button";
import { destinations } from "~/data/destinations";
import styles from "./destination.$id.module.css";

export function meta({ params }: Route.MetaArgs) {
  const destination = destinations.find((d) => d.id === params.id);
  return [
    { title: `${destination?.name || "Destination"} - TEMBEAFRICA` },
    {
      name: "description",
      content: destination?.funFacts[0] || "Explore this amazing East African destination",
    },
  ];
}

export default function DestinationDetail() {
  const { id } = useParams();
  const destination = destinations.find((d) => d.id === id);

  if (!destination) {
    return (
      <>
        <Header />
        <div className={styles.container}>
          <h1>Destination not found</h1>
          <Link to="/explore">
            <Button>Back to Explore</Button>
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.hero}>
          <img src={destination.imageUrl} alt={destination.name} className={styles.heroImage} />
          <h1 className={styles.title}>{destination.name}</h1>
          <p className={styles.country}>{destination.country}</p>
          <div className={styles.tags}>
            {destination.interests.map((interest) => (
              <span key={interest} className={styles.tag}>
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Fun facts</h2>
          <ul className={styles.list}>
            {destination.funFacts.map((fact, index) => (
              <li key={index} className={styles.listItem}>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Is this right for you?</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Crowd Level</span>
              <span className={styles.infoValue}>{destination.crowdLevel}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Budget Range</span>
              <span className={styles.infoValue}>
                ${destination.budgetRange.low}-${destination.budgetRange.high}/day
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Conservation</span>
              <span className={styles.infoValue}>{destination.conservationScore}/10</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Safety</span>
              <span className={styles.infoValue}>{destination.safetyScore}/10</span>
            </div>
          </div>
          <div className={styles.infoItem} style={{ marginTop: "var(--space-4)" }}>
            <span className={styles.infoLabel}>Best Months to Visit</span>
            <div className={styles.monthsList}>
              {destination.bestMonths.map((month) => (
                <span key={month} className={styles.month}>
                  {month}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Honest trade-offs</h2>
          <ul className={styles.list}>
            {destination.tradeOffs.map((tradeOff, index) => (
              <li key={index} className={`${styles.listItem} ${styles.tradeOffItem}`}>
                {tradeOff}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>How to get there</h2>
          <div className={styles.routes}>
            {destination.accessRoutes.map((route, index) => (
              <div key={index} className={styles.route}>
                <div className={styles.routeHeader}>
                  <span className={styles.routeFrom}>From {route.from}</span>
                  <span className={styles.routeMode}>{route.mode}</span>
                </div>
                <div className={styles.routeDuration}>Duration: {route.duration}</div>
                <div className={styles.routeNote}>{route.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Location</h2>
          <div className={styles.mapPlaceholder}>Map integration ready (Mapbox/Google Maps)</div>
        </div>

        <div className={styles.section} style={{ background: "var(--color-accent-primary)", color: "white" }}>
          <h2 className={styles.sectionTitle} style={{ color: "white" }}>
            Need help planning?
          </h2>
          <p className={styles.helpText}>
            We can connect you with verified local experts who know this destination inside out. No bookings, just
            honest advice.
          </p>
          <Button className={styles.helpButton}>Request Planning Help</Button>
        </div>
      </div>
    </>
  );
}
