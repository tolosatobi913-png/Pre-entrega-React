import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./componentes/layout/layout";
import ItemListContainer from "./componentes/layout/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./componentes/layout/ItemListContainer/ItemDetailContainer";
import { RutaProtegida } from "./componentes/RutaProtegida";
import { Inicio } from "./pages/Inicio";
import { Carrito } from "./pages/Carrito";
import { Login } from "./pages/Login";
import { Registro } from "./pages/Registro";
import { Perfil } from "./pages/Perfil";
import { GestionProductos } from "./pages/GestionProductos";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<ItemListContainer />} />
          <Route path="/productos/:id" element={<ItemDetailContainer />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
          <Route path="/gestion" element={<RutaProtegida><GestionProductos /></RutaProtegida>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
