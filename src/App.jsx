// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import CadastrarFilmePage from './pages/CadastrarFilmePage.jsx';
import AlterarFilmePage from './pages/AlterarFilmePage.jsx';
import './App.css';

// 1. Importa o Header
import Header from './components/Header.jsx';

function App() {
  return (
    <div> {/* Embrulha tudo numa div */}
      {/* 2. Coloca o Header aqui (ele vai aparecer em todas as páginas) */}
      <Header />

      {/* 3. O conteúdo da página muda aqui em baixo */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cadastrar" element={<CadastrarFilmePage />} />
        <Route path="/alterar/:id" element={<AlterarFilmePage />} />
      </Routes>
    </div>
  );
}

export default App;