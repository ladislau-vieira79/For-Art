
import './App.css';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import LayoutMobile from "./components/Layout/LayoutMobile/layoutMobile";
import Carregamento from './components/Carregamento/Carregamento';
import Explorar from './pages/Explorar/Explorar';
import Galerias from './pages/Galerias/Galerias';
import Sobre from './pages/Sobre/Sobre';
import Home from './pages/home/Home'
import Cadastro from './components/Cadastro/Cadastro'
import Login from './components/login/Login'
import Artistas from './pages/Artistas/Artistas'
import PerfilGaleria from "./pages/Galerias/PerfilGaleria/PerfilGaleria";
import Mensagens from "./pages/Mensagens/Mensagens";
import Obra from "./pages/Obra/Obra";
import PublicarObra from "./pages/PublicarObra/PublicarObra";
import PublicarCurso from "./pages/publicarCurso/publicarCurso";
import Notificacoes from "./pages/Notificacoes/Notificacoes";
import Cursos from "./pages/Cursos/cursos";
import Colecao from "./pages/Colecao/colecao";
import PerfilArtistas from "./pages/PerfilArtistas/PerfilArtistas";
import PerfilColecionador from "./pages/PerfilColecionador/PerfilColecionador"
import Feed from './pages/Feed/Feed'
import Materiais from "./pages/Materiais/Materiais";
import Loja from "./pages/Loja/Loja";
import Produto from "./pages/Produto/Produto";
import RegistarLoja from "./pages/RegistarLoja/RegistarLoja";
import PainelLoja from "./pages/PainelLoja/PainelLoja";
import PaginaEventosNoticias from "./pages/EventosNoticias/PaginaEventosNoticias";
 


function App() {
  return (
    <div className="App">
     
       <BrowserRouter basename={process.env.PUBLIC_URL}>
       <Carregamento/> 
       <LayoutMobile>
        <Routes>
          {/* Sem barras */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Com barras (mobile/tablet) */}
          <Route path="/feed" element={<Feed />} />
          <Route path="/explorar" element={<Explorar />} />
          <Route path="/artistas" element={<Artistas />} />
          <Route path="/artista/:id" element={<PerfilArtistas />} />
          <Route path="/galerias" element={<Galerias />} />
          <Route path="/galeria/:id" element={<PerfilGaleria />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/obra/:id" element={<Obra />} />
          <Route path="/colecao/:slug" element={<Colecao />} />
          <Route path="/mensagens" element={<Mensagens />} />
          <Route path="/notificacoes" element={<Notificacoes />} />
          <Route path="/publicar" element={<PublicarObra />} />
          <Route path="/publicar-curso" element={<PublicarCurso />} />
          <Route path="/colecionador/:id" element={<PerfilColecionador />} />
          <Route path="/materiais" element={<Materiais />} />
          <Route path="/loja/:id" element={<Loja />} />
          <Route path="/produto/:id" element={<Produto />} />
          <Route path="/registar-loja" element={<RegistarLoja />} />
          <Route path="/minha-loja" element={<PainelLoja />} />
          <Route path="/eventos-noticias" element={<PaginaEventosNoticias />} />
        </Routes>
      </LayoutMobile>
    </BrowserRouter>
     

    </div>
  )
}

export default App;
