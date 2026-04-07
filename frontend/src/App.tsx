import "./App.css";
import { Particles } from "./components/ui/particles.tsx";
// import { Header } from "./components/layout/header.tsx";
import Header from "./components/layout/header.tsx";
import LandingPage from "./pages/LandingPage.tsx";

function App() {
  return (
    <div className="relative min-h-screen">
      <Particles className="absolute inset-0 -z-10" />
      <LandingPage />
    </div>
  );
}
export default App;
