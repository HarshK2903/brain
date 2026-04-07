import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 py-5">
      <div className="container mx-auto max-w-6xl glass rounded-2xl shadow-xl border border-white/20">
        <div className=" mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary ">Bookify</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              className="bg-white border-2 border-black text-black hover:bg-black hover:text-white"
              size="sm"
            >
              Login
            </Button>
            <Button
              className="hover:bg-white hover:text-black hover:border-2 hover:border-black"
              size="sm"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";

// const Header = () => {
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       // Trigger the effect after scrolling 20 pixels
//       setIsScrolled(window.scrollY > 20);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed left-0 right-0 z-50 px-4 transition-all duration-500 ease-in-out ${
//         isScrolled ? "top-2" : "top-6"
//       }`}
//     >
//       <div
//         className={`mx-auto transition-all duration-500 ease-in-out border border-white/20 shadow-xl bg-white/80 backdrop-blur-md overflow-hidden ${
//           isScrolled
//             ? "max-w-4xl rounded-xl" // Box gets narrower and sharper
//             : "max-w-6xl rounded-2xl" // Original wide box
//         }`}
//       >
//         <div
//           className={`flex items-center justify-between px-6 transition-all duration-500 ${
//             isScrolled ? "h-12" : "h-20" // Height shrinks
//           }`}
//         >
//           {/* Logo Area */}
//           <div className="flex items-center gap-2">
//             <span
//               className={`font-bold text-primary transition-all duration-500 ${
//                 isScrolled ? "text-lg" : "text-xl"
//               }`}
//             >
//               Bookify
//             </span>
//           </div>

//           {/* Buttons Area: The "Gaps" get smaller here */}
//           <div
//             className={`flex items-center transition-all duration-500 ${
//               isScrolled ? "gap-1" : "gap-4" // Elements get closer together
//             }`}
//           >
//             <Button
//               variant="ghost"
//               size={isScrolled ? "sm" : "default"}
//               className="transition-all duration-500"
//             >
//               Login
//             </Button>

//             <Button
//               size={isScrolled ? "sm" : "default"}
//               className={`bg-black text-white ring-2 ring-black ring-offset-2 transition-all duration-500 ${
//                 isScrolled ? "scale-90" : "scale-100"
//               }`}
//             >
//               Get Started
//             </Button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;
