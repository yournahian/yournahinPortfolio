import { PortfolioClient } from "@/components/PortfolioClient";
import { getAllVideoWorks } from "@/lib/videos";

export default function HomePage() {
  const works = getAllVideoWorks();
  return <PortfolioClient works={works} />;
}
