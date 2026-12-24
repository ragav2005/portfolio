import bandInternship from "./assets/band-internship.svg";
import bandProjects from "./assets/band-projects.svg";
import { Band } from "./components/Band";
import { Contact } from "./sections/Contact";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Internship } from "./sections/Internship";
import { MoreProjects } from "./sections/MoreProjects";
import { TernaryTool } from "./sections/TernaryTool";
import { Timeline } from "./sections/Timeline";
import { TraceLane } from "./sections/TraceLane";
import { WebProjects } from "./sections/WebProjects";

const App = () => (
  <div className="overflow-hidden">
    <Header />
    <Hero />
    <main>
      <Band
        src={bandInternship}
        label="An intern badge between a screenshot and a pair of support messages"
      />
      <Internship />
      <Band src={bandProjects} label="App windows: a model, a whiteboard, code and a link" />
      <TraceLane />
      <TernaryTool />
      <WebProjects />
      <MoreProjects />
      <Timeline />
    </main>
    <Contact />
  </div>
);

export default App;
