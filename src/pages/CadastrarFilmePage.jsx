// src/pages/CadastrarFilmePage.jsx
import { useState, useEffect } from 'react';
import api from '../services/api.js'; // A nossa "ponte" Axios
import { useNavigate } from 'react-router-dom'; // Hook para nos "redirecionar"

// Estilos simples para o formulário
const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    maxWidth: '500px',
    margin: '20px',
  },
  input: {
    padding: '10px',
    fontSize: '1rem',
  },
  select: {
    padding: '10px',
    fontSize: '1rem',
    height: '150px', // Altura para o multi-select
  },
  button: {
    padding: '10px',
    fontSize: '1rem',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  }
};

export default function CadastrarFilmePage() {
  // Hook para navegar
  const navigate = useNavigate();

  // 1. Estado para os campos de texto do formulário
  const [formData, setFormData] = useState({
    titulo: '',
    faixaEtaria: '',
    genero: '',
  });

  // 2. Estado para guardar a LISTA de TODOS os atores (que vem da API)
  const [availableActors, setAvailableActors] = useState([]);

  // 3. Estado para guardar os IDs dos atores que o utilizador SELECIONOU
  const [selectedActors, setSelectedActors] = useState([]);

  // 4. useEffect: Roda UMA VEZ para buscar os atores da API
  useEffect(() => {
    async function fetchActors() {
      try {
        const response = await api.get('/api/actors'); // Chama o backend
        setAvailableActors(response.data); // Guarda a lista de atores
      } catch (error) {
        console.error("Erro ao buscar atores:", error);
      }
    }
    fetchActors(); // Chama a função
  }, []); // O [] vazio significa "roda só uma vez"

  // 5. Handler para atualizar os campos de texto (Título, Gênero, etc.)
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  }

  // 6. Handler ESPECIAL para o <select multiple> (Atores)
  function handleActorChange(e) {
    // Pega todas as <options> que estão selecionadas
    const selectedIds = Array.from(e.target.selectedOptions, option => option.value);
    setSelectedActors(selectedIds); // Guarda o ARRAY de IDs
  }

  // 7. Handler para quando o formulário é ENVIADO
  async function handleSubmit(e) {
    e.preventDefault(); // Impede o "refresh" da página
    
    // Junta todos os dados num objeto só, pronto para a API
    const movieData = {
      titulo: formData.titulo,
      faixaEtaria: Number(formData.faixaEtaria), // Converte para Número
      genero: formData.genero,
      atores: selectedActors, // O nosso array de IDs
    };

    try {
      // 8. Usa a "ponte" (api) para ENVIAR (POST) o filme para o backend
      await api.post('/api/movies', movieData);
      
      alert('Filme cadastrado com sucesso!'); // Feedback
      
      // 9. Redireciona o utilizador de volta para a lista de filmes
      navigate('/');

    } catch (error) {
      console.error("Erro ao cadastrar filme:", error);
      alert('Erro ao cadastrar filme. Verifique a consola.');
    }
  }

  // 9. Renderizar (mostrar) o formulário
  return (
    <div style={{ padding: '20px' }}>
      <h2>Cadastrar Novo Filme</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="titulo"
          placeholder="Digite um Título"
          value={formData.titulo}
          onChange={handleChange}
          style={styles.input}
          required // Validação básica de HTML
        />
        <input
          type="number"
          name="faixaEtaria"
          placeholder="Digite uma Faixa Etária"
          value={formData.faixaEtaria}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="genero"
          placeholder="Digite um Gênero"
          value={formData.genero}
          onChange={handleChange}
          style={styles.input}
          required
        />
        
        <label>Selecione os Atores (Segure Ctrl para selecionar vários):</label>
        <select
          multiple={true} // Permite selecionar vários
          onChange={handleActorChange}
          style={styles.select}
          required
        >
          {/* Faz um loop na lista de atores que buscámos da API */}
          {availableActors.map(actor => (
            <option key={actor._id} value={actor._id}>
              {actor.nome}
            </option>
          ))}
        </select>

        <button type="submit" style={styles.button}>
          Cadastrar
        </button>
      </form>
    </div>
  );
}