import Doc from "#components/Doc"
import Hero from "#components/Hero"
import Navbar from "#components/Navbar"
import ContactWindow from "#windows/Contact";
import FinderWindow from "#windows/Finder";
import ImageWindow from "#windows/ImageWindow";
import ResumeWindow from "#windows/Resume";
import SafariWindow from "#windows/Safari";
import TerminalWindow from "#windows/Terminal";
import TextWindow from "#windows/Text";
import gsap from "gsap";
import { Draggable } from "gsap/all";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Doc />

      <TerminalWindow />
      <SafariWindow />
      <ResumeWindow />
      <FinderWindow />
      <TextWindow />
      <ImageWindow />
      <ContactWindow />
    </main>
  )
}

export default App