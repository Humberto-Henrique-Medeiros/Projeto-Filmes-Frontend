// src/pages/AlterarFilmePage.jsx
import { useState, useEffect } from 'react';
import api from '../services/api.js'; // A nossa "ponte" Axios
import { useNavigate, useParams } from 'react-router-dom'; // Hooks!

// Estilos (os mesmos do Cadastrar)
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
    height: '150px',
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

export default function AlterarFilmePage() {
  // Hooks
  const navigate = useNavigate(); // Para nos redirecionar
  const { id } = useParams(); // <-- Pega o ID da URL (ex: /alterar/ID_VEM_AQUI)

  // 1. Estado para os campos do formulário (começa vazio)
  const [formData, setFormData] = useState({
    titulo: '',
    faixaEtaria: '',
    genero: '',
  });

  // 2. Estado para a LISTA de TODOS os atores
  const [availableActors, setAvailableActors] = useState([]);

  // 3. Estado para os IDs dos atores que estão SELECIONADOS
  const [selectedActors, setSelectedActors] = useState([]);

  // 4. useEffect: Roda UMA VEZ para buscar os dados
  useEffect(() => {
    async function fetchData() {
      try {
        // --- Duas buscas ao mesmo tempo ---
        
        // A) Busca TODOS os atores para preencher o <select>
        const actorsResponse = await api.get('/api/actors');
        setAvailableActors(actorsResponse.data);

        // B) Busca OS DADOS DO FILME ESPECÍFICO (usando o ID da URL)
        // (É para isto que serve a rota nova que fizeste no backend!)
        const movieResponse = await api.get(`/api/movies/${id}`);
        
        // --- Pré-preenche o formulário ---
        // Preenche os campos de texto (titulo, genero, etc.)
        setFormData(movieResponse.data);
        
        // Preenche os atores que já estão selecionados
        // (O .map() transforma o array de objetos de atores [ {id, nome} ]
        // num array SÓ de IDs [ "id1", "id2" ], que é o que o <select> entende)
        const actorIds = movieResponse.data.atores.map(actor => actor._id);
        setSelectedActors(actorIds);
        
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
        alert("Erro ao buscar dados do filme.");
      }
    }
    
    fetchData(); // Chama a função
  }, [id]); // O [id] significa "roda esta função de novo se o ID da URL mudar"

  // 5. Handler para os campos de texto
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  }

  // 6. Handler para o <select multiple> (Atores)
  function handleActorChange(e) {
    const selectedIds = Array.from(e.target.selectedOptions, option => option.value);
    setSelectedActors(selectedIds);
  }

  // 7. Handler para quando o formulário é ENVIADO (Atualizar)
  async function handleSubmit(e) {
    e.preventDefault();
    
    const movieData = {
      titulo: formData.titulo,
      faixaEtaria: Number(formData.faixaEtaria),
      genero: formData.genero,
      atores: selectedActors, // O nosso array de IDs atualizado
    };

    try {
      // 8. Usa a "ponte" (api) para ENVIAR (PUT) as alterações
      await api.put(`/api/movies/${id}`, movieData);
      
      alert('Filme atualizado com sucesso!');
      
      // 9. Redireciona o utilizador de volta para a lista de filmes
      navigate('/');

    } catch (error) {
      console.error("Erro ao atualizar filme:", error);
      alert('Erro ao atualizar filme.');
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Alterar Filme</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Título:</label>
        <input
          type="text"
          name="titulo"
          value={formData.titulo} // <-- VALUE pré-preenchido
          onChange={handleChange}
          style={styles.input}
          required
        />
        <label>Faixa Etária:</label>
        <input
          type="number"
          name="faixaEtaria"
          value={formData.faixaEtaria} // <-- VALUE pré-preenchido
          onChange={handleChange}
          style={styles.input}
          required
        />
        <label>Gênero:</label>
        <input
          type="text"
          name="genero"
          value={formData.genero} // <-- VALUE pré-preenchido
          onChange={handleChange}
          style={styles.input}
          required
        />
        
        <label>Selecione os Atores (Segure Ctrl para selecionar vários):</label>
        <select
          multiple={true}
          value={selectedActors} // <-- VALUE pré-preenchido (mágica do React)
          onChange={handleActorChange}
          style={styles.select}
          required
        >
          {availableActors.map(actor => (
            <option key={actor._id} value={actor._id}>
              {actor.nome}
            </option>
          ))}
        </select>

        <button type="submit" style={styles.button}>
          Salvar Alterações
        </button>
      </form>
    </div>
  );
}