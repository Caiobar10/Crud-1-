import { BrowserRouter, Routes, Route } from "react-router-dom";
import Listar from "./pages/Listar";
import Criar from "./pages/Criar";
import Editar from "./pages/Editar";

function App() {
  return (
    <BrowserRouter>
        <Routes>
        <Route path="/" element={<Listar />} />
        <Route path="/novo" element={<Criar />} />
        <Route path="/editar/:id" element={<Editar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;