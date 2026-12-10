import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Anatomy from "./components/Anatomy";
import Fabric from "./components/Fabric";
import Build from "./components/Build";
import Styles from "./components/Styles";
import Smoking from "./components/Smoking";
import { JacketBuilder, TrouserBuilder } from "./components/Builders";
import Inside from "./components/Inside";
import Fitting from "./components/Fitting";
import Phrasebook from "./components/Phrasebook";
import OrderCard from "./components/OrderCard";
import ColoursPage from "./components/ColoursPage";
import Footer from "./components/Footer";
import { useRoute } from "./route";
import { PicksProvider } from "./state";

export default function App() {
  const route = useRoute();
  return (
    <PicksProvider>
      <Nav route={route} />
      {route === "colours" ? (
        <main>
          <ColoursPage />
        </main>
      ) : (
        <main>
          <div data-noprint>
            <Hero />
            <Process />
            <Anatomy />
            <Fabric />
            <Build />
            <Styles />
            <Smoking />
            <JacketBuilder />
            <Inside />
            <TrouserBuilder />
            <Fitting />
            <Phrasebook />
          </div>
          <OrderCard />
        </main>
      )}
      <Footer />
    </PicksProvider>
  );
}
