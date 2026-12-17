import SocialSyncHero from "../components/socialsync/SocialSyncHero";
import SocialSyncPrinciples from "../components/socialsync/SocialSyncPrinciples";
import HowItWorks from "../components/socialsync/HowItWorks";
import PlatformSetup from "../components/socialsync/PlatformSetup";
import SocialSyncCTA from "../components/socialsync/SocialSyncCTA";

export default function SocialSyncView() {
  return (
    <main>
      <SocialSyncHero />
      <SocialSyncPrinciples />
      <HowItWorks />
      <PlatformSetup />
      <SocialSyncCTA />
    </main>
  );
}
