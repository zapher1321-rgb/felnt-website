import CompanyOverview from "../components/company/CompanyOverview";
import ProductTiles from "../components/products/ProductTiles";
import CompanyPrinciples from "../components/company/CompanyPrinciples";
import StrategicDirection from "../components/company/StrategicDirection";

export default function CompanyView({ onNavigate }) {
  return (
    <main>
      <CompanyOverview onNavigate={onNavigate} />
      <ProductTiles onNavigate={onNavigate} />
      <CompanyPrinciples />
      <StrategicDirection />
    </main>
  );
}
