import { useEffect } from "react";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import ClinicIntro from "../components/home/ClinicIntro";
import RecoveryJourney from "../components/home/RecoveryJourney";
import FAQ from "../components/home/FAQ";
import AppointmentCTA from "../components/home/AppointmentCTA";

function Home() {
  useEffect(() => {
    document.title = "VitalMove Physiotherapy | Move Better. Live Better.";
  }, []);

  return (
    <main>
      <Hero />
      <Services />
      <ClinicIntro />
      <RecoveryJourney />
      <FAQ />
      <AppointmentCTA />
    </main>
  );
}

export default Home;
