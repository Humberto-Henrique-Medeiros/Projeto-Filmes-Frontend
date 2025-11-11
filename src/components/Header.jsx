// src/components/Header.jsx
import { Link } from 'react-router-dom'; // Importa o "Link" para navegação

export default function Header() {
  // Estilos simples (inline) só para não ficar feio
  const navStyle = {
    backgroundColor: '#333',
    padding: '1rem',
    display: 'flex',
    gap: '1rem',
  };
  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.2rem',
  };

  return (
    <nav style={navStyle}>
      {/* O Link "to='/'" leva para a HomePage */}
      <Link to="/" style={linkStyle}>
        Listar Filmes
      </Link>

      {/* O Link "to='/cadastrar'" leva para a CadastrarFilmePage */}
      <Link to="/cadastrar" style={linkStyle}>
        Inserir Filme
      </Link>
    </nav>
  );
}