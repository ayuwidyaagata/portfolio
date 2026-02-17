import Doc from "#components/Doc"
import Hero from "#components/Hero"
import Navbar from "#components/Navbar"
import FinderWindow from "#windows/Finder";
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
    </main>
  )
}

export default App