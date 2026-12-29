import Navber from "@/components/Navber";
import Footer from "@/components/Footer";
import FundingPage from "@/components/founding/FundingPage";
import TotalFundsCard from "@/components/founding/TotalFundsCard";

const Funding = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navber />
      <main className="space-y-10 py-14 lg:py-20">
        <TotalFundsCard />
        <FundingPage />
      </main>
      <Footer />
    </div>
  );
};

export default Funding;
