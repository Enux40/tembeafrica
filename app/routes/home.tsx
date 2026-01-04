import { useState } from "react";
import { useNavigate, Link } from "react-router";
import type { Route } from "./+types/home";
import { destinations } from "~/data/destinations";
import styles from "./home.module.css";
import { Button } from "~/components/ui/button/button";
import { Card } from "~/components/ui/card/card";
import { Badge } from "~/components/ui/badge/badge";
import { Header } from "~/components/header/header";
import { Leaf, Search, Target, Scale, Globe, ArrowRight } from "lucide-react";

type Interest = "Safari" | "Beach" | "Culture" | "Primates" | "Hiking";
type Month =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";
type Budget = "low" | "mid" | "high";
type CrowdTolerance = "Low" | "Medium" | "High";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TEMBEAFRICA - Plan Your East Africa Trip" },
    {
      name: "description",
      content:
        "Find your perfect destination in Kenya, Uganda, or Tanzania. No bookings, no pressure—just honest planning.",
    },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState<Interest[]>([]);
  const [selectedMonths, setSelectedMonths] = useState<Month[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);
  const [selectedCrowd, setSelectedCrowd] = useState<CrowdTolerance | null>(
    null
  );

  const interests: Interest[] = ["Safari", "Beach", "Culture", "Primates", "Hiking"];
  const months: Month[] = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const toggleInterest = (interest: Interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const toggleMonth = (month: Month) => {
    setSelectedMonths((prev) =>
      prev.includes(month) ? prev.filter((m) => m !== month) : [...prev, month]
    );
  };

  const handleFindMatch = () => {
    // Calculate scores for each destination
    const scored = destinations.map((dest) => {
      let score = 0;

      // Interest matching
      const matchedInterests = selectedInterests.filter((interest) =>
        dest.interests.includes(interest)
      );
      score += matchedInterests.length * 20;

      // Month matching
      const matchedMonths = selectedMonths.filter((month) =>
        dest.bestMonths.includes(month)
      );
      score += matchedMonths.length * 10;

      // Budget matching
      if (selectedBudget) {
        if (dest.budgetRange[selectedBudget]) score += 15;
      }

      // Crowd tolerance matching
      if (selectedCrowd) {
        if (selectedCrowd === dest.crowdLevel) score += 10;
      }

      return { ...dest, score };
    });

    // Sort by score and get the best match
    const sorted = scored.sort((a, b) => b.score - a.score);
    const bestMatch = sorted[0];

    if (bestMatch && bestMatch.score > 0) {
      navigate(`/destination/${bestMatch.id}`);
    } else {
      navigate("/explore");
    }
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Plan your East Africa trip</h1>
          <p className={styles.subtitle}>
            Find your perfect destination in Kenya, Uganda, or Tanzania. No
            bookings, no pressure—just honest planning.
          </p>

          <Card className={styles.smartMatch}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitleRow}>
                <Leaf className={styles.leafIcon} />
                <div>
                  <h2 className={styles.cardTitle}>Smart Match</h2>
                  <p className={styles.cardSubtitle}>
                    Tell us what you're looking for
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>What excites you?</label>
              <div className={styles.filterOptions}>
                {interests.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`${styles.filterButton} ${
                      selectedInterests.includes(interest)
                        ? styles.filterButtonActive
                        : ""
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                When are you traveling?
              </label>
              <div className={styles.monthGrid}>
                {months.map((month) => (
                  <button
                    key={month}
                    onClick={() => toggleMonth(month)}
                    className={`${styles.monthButton} ${
                      selectedMonths.includes(month)
                        ? styles.monthButtonActive
                        : ""
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                Daily budget per person
              </label>
              <div className={styles.budgetGrid}>
                <button
                  onClick={() => setSelectedBudget("low")}
                  className={`${styles.budgetCard} ${
                    selectedBudget === "low" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Budget</div>
                  <div className={styles.budgetRange}>$50-150/day</div>
                </button>
                <button
                  onClick={() => setSelectedBudget("mid")}
                  className={`${styles.budgetCard} ${
                    selectedBudget === "mid" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Mid-range</div>
                  <div className={styles.budgetRange}>$150-400/day</div>
                </button>
                <button
                  onClick={() => setSelectedBudget("high")}
                  className={`${styles.budgetCard} ${
                    selectedBudget === "high" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Luxury</div>
                  <div className={styles.budgetRange}>$400+/day</div>
                </button>
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Crowd tolerance</label>
              <div className={styles.budgetGrid}>
                <button
                  onClick={() => setSelectedCrowd("Low")}
                  className={`${styles.budgetCard} ${
                    selectedCrowd === "Low" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Solitude seeker</div>
                  <div className={styles.budgetRange}>Off the beaten path</div>
                </button>
                <button
                  onClick={() => setSelectedCrowd("Medium")}
                  className={`${styles.budgetCard} ${
                    selectedCrowd === "Medium" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Balanced</div>
                  <div className={styles.budgetRange}>Some crowds okay</div>
                </button>
                <button
                  onClick={() => setSelectedCrowd("High")}
                  className={`${styles.budgetCard} ${
                    selectedCrowd === "High" ? styles.budgetCardActive : ""
                  }`}
                >
                  <div className={styles.budgetTitle}>Popular is fine</div>
                  <div className={styles.budgetRange}>Peak season ready</div>
                </button>
              </div>
            </div>

            <Button
              onClick={handleFindMatch}
              className={styles.matchButton}
              size="lg"
            >
              <Search className={styles.searchIcon} />
              Find My Match
            </Button>
          </Card>

          <div className={styles.exploreSection}>
            <p className={styles.exploreText}>
              Or browse all destinations at your own pace
            </p>
            <Button
              variant="outline"
              onClick={() => navigate("/explore")}
              className={styles.exploreButton}
            >
              Explore All Destinations
              <ArrowRight className={styles.arrowIcon} />
            </Button>
          </div>
        </section>

        <section className={styles.principles}>
          <h2 className={styles.principlesTitle}>
            Planning-first. Trust-first.
          </h2>
          <div className={styles.principlesGrid}>
            <div className={styles.principleCard}>
              <Target className={styles.principleIcon} />
              <h3 className={styles.principleTitle}>No bookings</h3>
              <p className={styles.principleText}>
                Plan with zero pressure. Book when you're ready.
              </p>
            </div>
            <div className={styles.principleCard}>
              <Scale className={styles.principleIcon} />
              <h3 className={styles.principleTitle}>Honest trade-offs</h3>
              <p className={styles.principleText}>
                We tell you what's great and what's not.
              </p>
            </div>
            <div className={styles.principleCard}>
              <Globe className={styles.principleIcon} />
              <h3 className={styles.principleTitle}>Local knowledge</h3>
              <p className={styles.principleText}>
                Insights from travelers and experts.
              </p>
            </div>
          </div>
        </section>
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
