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
      <Waitlist onSubmit={async (email) => {
        const res = await fetch("/api/v1/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || "Request failed");
      }} />
    </main>
  );
}