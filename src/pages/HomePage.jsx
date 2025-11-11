// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import api from '../services/api.js';
// IMPORTA O useNavigate PARA PODERMOS NAVEGAR
import { useNavigate } from 'react-router-dom'; 

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
  th: {
    backgroundColor: '#333',
    color: 'white',
    padding: '10px',
  },
  td: {
    border: '1px solid #ddd',
    padding: '8px',
    textAlign: 'center',
  },
};

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate(); // Inicia o hook de navegação

  // --- FUNÇÃO PARA BUSCAR OS FILMES (JÁ A TENS) ---
  // (Vamos movê-la para fora do useEffect para a podermos reutilizar)
  async function fetchMovies() {
    try {
      const response = await api.get('/api/movies');
      setMovies(response.data);
    } catch (error) {
      console.error("Erro ao buscar filmes:", error);
    }
  }

  // useEffect: Roda UMA VEZ assim que a página carrega
  useEffect(() => {
    fetchMovies(); // Chama a função para buscar os dados
  }, []);

  // --- (1) FUNÇÃO NOVA PARA DELETAR O FILME ---
  async function handleDelete(movieId) {
    // Pergunta ao utilizador se tem a certeza
    if (!window.confirm("Tens a certeza que queres remover este filme?")) {
      return; // Se disser "Não", para a função
    }

    try {
      // 1. Usa a "ponte" (api) para fazer um DELETE no backend
      await api.delete(`/api/movies/${movieId}`);
      
      alert('Filme removido com sucesso!');
      
      // 2. ATUALIZA A LISTA: Busca os filmes de novo
      // (Isto faz o filme apagado desaparecer da tabela)
      fetchMovies(); 
      
    } catch (error) {
      console.error("Erro ao remover filme:", error);
      alert('Erro ao remover o filme.');
    }
  }

  // --- (2) FUNÇÃO NOVA PARA IR PARA A PÁGINA DE ALTERAR ---
  // (Vamos já deixar isto pronto para o próximo passo)
  function handleUpdate(movieId) {
    // Navega o utilizador para a página de alteração, passando o ID
    navigate(`/alterar/${movieId}`);
  }


  return (
    <div style={{ padding: '20px' }}>
      <h2>Lista de Filmes</h2>
      
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Título</th>
            <th style={styles.th}>Faixa Etária</th>
            <th style={styles.th}>Gênero</th>
            <th style={styles.th}>Atores</th>
            <th style={styles.th}>Operações</th>
          </tr>
        </thead>
        <tbody>
          {movies.map(movie => (
            <tr key={movie._id}>
              <td style={styles.td}>{movie.titulo}</td>
              <td style={styles.td}>{movie.faixaEtaria}</td>
              <td style={styles.td}>{movie.genero}</td>
              <td style={styles.td}>
                {movie.atores.map(actor => actor.nome).join(', ')}
              </td>
              <td style={styles.td}>
                {/* --- (3) onClick ADICIONADO AQUI --- */}
                <button onClick={() => handleUpdate(movie._id)}>
                  Alterar
                </button>
                
                {/* --- (4) onClick ADICIONADO AQUI --- */}
                <button 
                  onClick={() => handleDelete(movie._id)} 
                  style={{ marginLeft: '5px' }}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}