import About, { HonoursStrip } from './About';
import Numbers from './Numbers';
import Vision from './Vision';
import Ventures from './Ventures';
import Projects from './Projects';
import Honours from './Honours';
import Journey from './Journey';
import Spotlight from './Spotlight';
import Voices from './Voices';
import Contact from './Contact';

/** Every section after the hero, loaded as one chunk. */
export default function Below() {
  return (
    <>
      <HonoursStrip />
      <About />
      <Numbers />
      <Vision />
      <Ventures />
      <Projects />
      <Honours />
      <Journey />
      <Spotlight />
      <Voices />
      <Contact />
    </>
  );
}
