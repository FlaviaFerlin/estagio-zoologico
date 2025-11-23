import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AnimalsList from "./pages/AnimalsList";
import CreateAnimal from "./pages/CreateAnimal";
import EditAnimal from "./pages/EditAnimal";
import AnimalDetails from "./pages/AnimalDetails"; // ✔ ADICIONADO

import CareList from "./pages/CareList";
import CreateCare from "./pages/CreateCare";
import EditarCuidado from "./pages/EditarCuidado";

import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Animais */}
        <Route path="/" element={<AnimalsList />} />
        <Route path="/animals" element={<AnimalsList />} />
        <Route path="/animals/create" element={<CreateAnimal />} />
        <Route path="/animals/edit/:id" element={<EditAnimal />} />
        <Route path="/animals/:id" element={<AnimalDetails />} />

        {/* Cuidados */}
        <Route path="/care" element={<CareList />} />
        <Route path="/care/create" element={<CreateCare />} />
        <Route path="/care/edit/:id" element={<EditarCuidado />} />
      </Routes>
    </Router>
  );
}
