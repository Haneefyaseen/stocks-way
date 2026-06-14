import { PortfolioIntelligence } from "@/components/dashboard/PortfolioIntelligence";
import { getCurrentUser } from "@/lib/auth-server";
import { getStocks } from "@/lib/stocks";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const stocks = await getStocks();

  if (!user) return null;

  return <PortfolioIntelligence stocks={stocks} />;
}
