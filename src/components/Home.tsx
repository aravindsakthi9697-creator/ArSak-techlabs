import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Pricing } from "./sections/Pricing";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import { Why } from "./sections/Why";
import { Work } from "./sections/Work";
import { Stage } from "./three/Stage";

export const Home = () => (
  <main id="main" tabIndex={-1} className="outline-none"><Stage /><About /><Work /><Services /><Process /><Why /><Pricing /><Contact /></main>
);
