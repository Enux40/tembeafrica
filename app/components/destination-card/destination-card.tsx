import { Link } from "react-router";
import type { Destination } from "~/data/destinations";
import { Button } from "~/components/ui/button/button";
import styles from "./destination-card.module.css";

interface DestinationCardProps {
  /**
   * The destination data to display
   * @important
   */
  destination: Destination;
  /**
   * Optional CSS class name
   */
  className?: string;
}

export function DestinationCard({ destination, className }: DestinationCardProps) {
  return (
    <div className={className}>
      <div className={styles.card}>
        <div className={styles.imageContainer}>
          <img src={destination.imageUrl} alt={destination.name} className={styles.image} />
        </div>
        <div className={styles.content}>
          <div className={styles.header}>
            <h3 className={styles.name}>{destination.name}</h3>
            <p className={styles.country}>{destination.country}</p>
          </div>
          <ul className={styles.facts}>
            {destination.funFacts.slice(0, 3).map((fact, index) => (
              <li key={index} className={styles.fact}>
                {fact}
              </li>
            ))}
          </ul>
          <div className={styles.tags}>
            {destination.interests.slice(0, 3).map((interest) => (
              <span key={interest} className={styles.tag}>
                {interest}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.footer}>
          <Link to={`/destination/${destination.id}`}>
            <Button style={{ width: "100%", backgroundColor: "var(--color-accent-primary)", color: "white" }}>
              Plan this destination
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
