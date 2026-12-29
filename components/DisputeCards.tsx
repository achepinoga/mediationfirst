import { ServiceCard } from "@/components/ServiceCard";
import { disputeCategories } from "@/data/pages";

const serviceLinks: Record<string, string> = {
  "Rodinné spory": "/rodinna-mediacia",
  "Pracovné spory": "/pracovna-mediacia",
  "Obchodné spory": "/obchodna-mediacia"
};

export function DisputeCards() {
  return <>{disputeCategories.map((category) => (
    <ServiceCard key={category} title={category} href={serviceLinks[category]} />
  ))}</>;
}
