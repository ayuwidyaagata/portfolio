import Doc from "#components/Doc"
import Hero from "#components/Hero"
import Navbar from "#components/Navbar"
import ResumeWindow from "#windows/Resume";
import SafariWindow from "#windows/Safari";
import TerminalWindow from "#windows/Terminal";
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
    </main>
  )
}

export default App