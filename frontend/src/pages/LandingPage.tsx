import Header from "../components/layout/header.tsx";
import fir from "../assets/fir.svg";
// import sec from "../assets/sec.svg";
import Features from "../components/shadcn-studio/blocks/features-section-01/features-section-01.tsx";
import { Brain } from "lucide-react";
import { CTASection } from "../components/ui/cta_section.tsx";
import { HowItWorksSection } from "../components/ui/howitworkssection.tsx";
import { LayoutDashboard, CalendarClock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Footer } from "@/components/layout/footer.tsx";

const featuresData = [
  {
    icon: LayoutDashboard,
    title: "Smart Organization",
    description: "Organize everything in one connected workspace.",
    cardBorderColor: "hover:border-blue-500",
    avatarTextColor: "text-blue-600",
    avatarBgColor: "bg-blue-100",
  },
  {
    icon: CalendarClock,
    title: "Secure Storage",
    description: "Your data is encrypted and safe.",
    cardBorderColor: "hover:border-green-500",
    avatarTextColor: "text-green-600",
    avatarBgColor: "bg-green-100",
  },
  {
    icon: ShieldCheck,
    title: "Fast Performance",
    description: "Lightning-fast access to your notes.",
    cardBorderColor: "hover:border-yellow-500",
    avatarTextColor: "text-yellow-600",
    avatarBgColor: "bg-yellow-100",
  },
];

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <Header />
      {/* Hero Section */}
      <div className="flex flex-col items-center   text-center gap-y-8 flex-1 px-6 pb-10">
        <div className="pt-24">
          <div className="max-w-3xl  space-y-4 ">
            <h1 className="py-10 text-balance relative z-20 mx-auto mb-4 mt-4 max-w-4xl text-center text-3xl font-semibold tracking-tight text-gray-700 dark:text-neutral-300 md:text-7xl">
              <span>Second Brain </span>
            </h1>
            <h2 className=" text-base sm:text-xl md:text-2xl font-medium">
              Second Brain is the connected worksapce where <br />
              better,faster work happens
            </h2>
            <Button>
              Enter in Other Brains <Brain className="h-4 w-4 ml-2" />
            </Button>
          </div>
          <div
            className="flex flex-col items-center justify-center
          max-w-5xl"
          >
            <div className="flex items-center">
              <div
                className=" relative w-75 h-75 sm:w-87.5 sm:h-87.5
              md:h-100 md:w-100"
              >
                <img src={fir} alt="document" className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <HowItWorksSection />
      {/* Feature Component */}
      <Features featuresList={featuresData} />
      <CTASection />
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
