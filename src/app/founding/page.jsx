import Navber from "@/components/Navber";
import Footer from "@/components/Footer";
import FundingPage from "@/components/founding/FundingPage";
import TotalFundsCard from "@/components/founding/TotalFundsCard";

const Funding = () => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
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
