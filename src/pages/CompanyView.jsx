import CompanyOverview from "../components/company/CompanyOverview";
import ProductTiles from "../components/products/ProductTiles";
import CompanyPrinciples from "../components/company/CompanyPrinciples";
import Waitlist from "../components/Waitlist";

export default function CompanyView({ onNavigate }) {
  return (
    <main className="flex flex-col gap-8">
      <CompanyOverview onNavigate={onNavigate} />
      <ProductTiles onNavigate={onNavigate} />
      <CompanyPrinciples />
      <Waitlist />
    </main>
  );
}