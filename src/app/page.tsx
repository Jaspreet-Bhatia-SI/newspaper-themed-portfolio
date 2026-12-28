import DailyProphetPortfolio from "@/components/DailyProphetPortfolio";
import ThemeRopeSwitcher from "@/components/ThemeRopeSwitcher";

export default function Home() {
  return (
    <>
      <ThemeRopeSwitcher
        theme="newspaper"
        targetUrl="https://jbsi-netflix-series.vercel.app"
      />
      <DailyProphetPortfolio />
    </>
  );
}
