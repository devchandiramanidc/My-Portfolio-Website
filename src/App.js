import { useState } from "react";
import Desktop from "./pages/Desktop";
import Taskbar from "./components/Taskbar";
import StartMenu from "./components/StartMenu";

function App() {
  const [startOpen, setStartOpen] = useState(false);

  return (
    <div>
      <Desktop />
      <StartMenu isOpen={startOpen} />
      <Taskbar toggleStart={() => setStartOpen(!startOpen)} />
    </div>
  );
}

export default App;