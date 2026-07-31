import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LifeCoachLanding from "./components/LifeCoachLanding";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LifeCoachLanding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;