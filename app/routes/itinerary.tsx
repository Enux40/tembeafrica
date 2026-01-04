import { useState } from "react";
import type { Route } from "./+types/itinerary";
import { Link } from "react-router";
import { Header } from "~/components/header/header";
import { Button } from "~/components/ui/button/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select/select";
import { Badge } from "~/components/ui/badge/badge";
import { destinations } from "~/data/destinations";
import styles from "./itinerary.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Itinerary Planner - TEMBEAFRICA" },
    {
      name: "description",
      content:
        "Create a realistic, region-based itinerary for your East Africa trip. Get honest advice and practical planning.",
    },
  ];
}

const interests = ["Safari", "Beach", "Culture", "Primates", "Hiking"];
const travelerTypes = ["Solo", "Couple", "Family/Small Group"];
const tripLengths = ["5 days", "7 days", "10 days", "14 days"];
const startingCities = ["Nairobi", "Kampala", "Dar es Salaam", "Arusha", "Entebbe"];

interface ItineraryBlock {
  day: string;
  region: string;
  activities: string[];
  accommodation: string;
  transport: string;
}

export default function Itinerary() {
  const [tripLength, setTripLength] = useState<string>("");
  const [travelerType, setTravelerType] = useState<string>("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [startingCity, setStartingCity] = useState<string>("");
  const [generatedItinerary, setGeneratedItinerary] = useState<ItineraryBlock[] | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest],
    );
  };

  const generateItinerary = () => {
    const days = parseInt(tripLength);
    const matchedDestinations = destinations
      .filter((dest) => selectedInterests.some((interest) => dest.interests.includes(interest)))
      .slice(0, 2);

    const blocks: ItineraryBlock[] = [];

    if (days >= 5) {
      blocks.push({
        day: "Days 1-2",
        region: startingCity,
        activities: ["Arrive and acclimatize", "City orientation", "Visit local attractions"],
        accommodation: "Mid-range hotel in city center",
        transport: "Airport transfer",
      });
    }

    if (matchedDestinations[0]) {
      const dest = matchedDestinations[0];
      blocks.push({
        day: days <= 7 ? "Days 3-5" : "Days 3-7",
        region: dest.name,
        activities: dest.interests.includes("Safari")
          ? ["Morning and evening game drives", "Wildlife photography", "Sundowner experience"]
          : dest.interests.includes("Beach")
            ? ["Beach relaxation", "Water sports", "Local cuisine tasting"]
            : ["Cultural tours", "Guided hikes", "Community visits"],
        accommodation: dest.budgetRange.mid > 200 ? "Luxury lodge or tented camp" : "Mid-range lodge",
        transport: `${dest.accessRoutes[0].mode} from ${startingCity}`,
      });
    }

    if (days >= 10 && matchedDestinations[1]) {
      const dest = matchedDestinations[1];
      blocks.push({
        day: "Days 8-12",
        region: dest.name,
        activities: dest.interests.includes("Primates")
          ? ["Gorilla/chimp trekking", "Nature walks", "Conservation talks"]
          : dest.interests.includes("Hiking")
            ? ["Summit attempt", "Acclimatization hikes", "Rest and recovery"]
            : ["Exploration activities", "Local experiences", "Relaxation"],
        accommodation: dest.budgetRange.high > 500 ? "Premium accommodation" : "Standard lodge",
        transport: `Transfer from ${matchedDestinations[0].name}`,
      });
    }

    blocks.push({
      day: `Day${days > 7 ? "s" : ""} ${days - 1}-${days}`,
      region: startingCity,
      activities: ["Return to starting city", "Last-minute shopping", "Departure"],
      accommodation: "Day room if needed",
      transport: "Return transfer",
    });

    setGeneratedItinerary(blocks);
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/itinerary?shared=true`;
    navigator.clipboard.writeText(shareUrl);
    alert("Shareable link copied to clipboard!");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.pageContainer}>
      <Header />
      
      <main className={styles.main}>
        <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Build Your Itinerary</h1>
          <p className={styles.subtitle}>Create a realistic, region-based plan for your East Africa adventure</p>
        </div>

        <div className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Trip length</label>
            <Select value={tripLength} onValueChange={setTripLength}>
              <SelectTrigger>
                <SelectValue placeholder="Select trip duration" />
              </SelectTrigger>
              <SelectContent>
                {tripLengths.map((length) => (
                  <SelectItem key={length} value={length}>
                    {length}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Traveler type</label>
            <Select value={travelerType} onValueChange={setTravelerType}>
              <SelectTrigger>
                <SelectValue placeholder="Select traveler type" />
              </SelectTrigger>
              <SelectContent>
                {travelerTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Interests</label>
            <div className={styles.interestTags}>
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`${styles.interestTag} ${selectedInterests.includes(interest) ? styles.active : ""}`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Starting city</label>
            <Select value={startingCity} onValueChange={setStartingCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select starting city" />
              </SelectTrigger>
              <SelectContent>
                {startingCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={generateItinerary} className={styles.submitButton}>
            Generate Itinerary
          </Button>
        </div>

          {generatedItinerary && (
            <div className={styles.result}>
            <div className={styles.resultHeader}>
              <h2 className={styles.resultTitle}>Your East Africa Itinerary</h2>
              <p className={styles.resultMeta}>
                {tripLength} • {travelerType} • Starting from {startingCity}
              </p>
            </div>

            <div className={styles.timeline}>
              {generatedItinerary.map((block, index) => (
                <div key={index} className={styles.block}>
                  <div className={styles.blockDay}>{block.day}</div>
                  <h3 className={styles.blockRegion}>{block.region}</h3>

                  <div className={styles.blockSection}>
                    <div className={styles.blockLabel}>Activities</div>
                    <ul className={styles.blockList}>
                      {block.activities.map((activity, i) => (
                        <li key={i} className={styles.blockListItem}>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.blockSection}>
                    <div className={styles.blockLabel}>Accommodation</div>
                    <p className={styles.blockText}>{block.accommodation}</p>
                  </div>

                  <div className={styles.blockSection}>
                    <div className={styles.blockLabel}>Transport</div>
                    <p className={styles.blockText}>{block.transport}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.warnings}>
              <h3 className={styles.warningsTitle}>Realism Notes</h3>
              <ul className={styles.warningsList}>
                <li className={styles.warningItem}>
                  Budget estimate: $
                  {travelerType === "Solo" ? "1,500-2,500" : travelerType === "Couple" ? "3,000-5,000" : "5,000-8,000"}{" "}
                  total
                </li>
                <li className={styles.warningItem}>Book accommodations 2-3 months in advance for peak season</li>
                <li className={styles.warningItem}>Factor in travel time between destinations (often 4-8 hours)</li>
                <li className={styles.warningItem}>Consider travel insurance and required vaccinations</li>
                <li className={styles.warningItem}>
                  {travelerType === "Solo"
                    ? "Solo travelers often join group tours for safaris"
                    : "Group discounts available for 4+ travelers"}
                </li>
              </ul>
            </div>

            <div className={styles.actions}>
              <Button onClick={handleShare} className={`${styles.actionButton} ${styles.shareButton}`}>
                Share Itinerary
              </Button>
              <Button onClick={handlePrint} className={`${styles.actionButton} ${styles.printButton}`}>
                Print Itinerary
              </Button>
            </div>
            </div>
          )}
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
