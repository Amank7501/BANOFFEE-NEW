import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FoundersLetter from "./components/FoundersLetter.jsx";
import WhyBanoffee from "./components/WhyBanoffee.jsx";
import Signatures from "./components/Signatures.jsx";
import Menu from "./components/Menu.jsx";
import BehindKitchen from "./components/BehindKitchen.jsx";
import StoryCta from "./components/StoryCta.jsx";
import CustomCakes from "./components/CustomCakes.jsx";
import Gallery from "./components/Gallery.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Marquee from "./components/Marquee.jsx";
import Divider from "./components/Divider.jsx";
import Cursor from "./components/Cursor.jsx";

const IVORY = "#f7f1e5";
const ESPRESSO = "#150c06";

export default function App() {
  return (
    <div className="grain">
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={["Handcrafted", "Small Batch", "Bengaluru"]} dark />
        <div className="bg-espresso-950">
          <Divider fill={IVORY} />
        </div>
        <FoundersLetter />
        <WhyBanoffee />
        <div className="bg-cream">
          <Divider fill={ESPRESSO} flip />
        </div>
        <Signatures />
        <div className="bg-espresso-950">
          <Divider fill={IVORY} />
        </div>
        <Menu />
        <Marquee
          items={["Brownies", "Tarts", "Cupcakes", "Cheesecakes", "Celebration Cakes"]}
        />
        <BehindKitchen />
        <StoryCta />
        <CustomCakes />
        <div className="bg-cream">
          <Divider fill={IVORY} flip />
        </div>
        <Gallery />
        <div className="bg-ivory">
          <Divider fill={ESPRESSO} flip />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
