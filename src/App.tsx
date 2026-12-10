import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Produtos from "./pages/produtos/Produtos";
import Cadastro from "./pages/cadastro/Cadastro";
import DetalheProdutos from "./pages/DetalheProdutos/DetalheProdutos";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admProdutos" element={<Produtos />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/detalheProduto/:id" element={<DetalheProdutos />} />
      </Routes>
      <Footer />
    </>
  );
}