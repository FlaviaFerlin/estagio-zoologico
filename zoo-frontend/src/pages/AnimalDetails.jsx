import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function AnimalDetails() {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://localhost:5000/api/Animais/${id}`);
        const data = await res.json();
        setAnimal(data);
      } catch (err) {
        console.error("Erro ao carregar animal:", err);
      }
    }

    load();
  }, [id]);

  if (!animal) return <p>Carregando...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Detalhes do Animal</h2>

      {/* FOTO BASE64 */}
      {animal.imagem && (
        <img
          src={animal.imagem}
          alt={animal.nome}
          style={{
            width: 350,
            borderRadius: 12,
            marginBottom: 20,
            objectFit: "cover",
          }}
        />
      )}

      <p><strong>Nome:</strong> {animal.nome}</p>
      <p><strong>Descrição:</strong> {animal.descricao}</p>
      <p><strong>Espécie:</strong> {animal.especie}</p>
      <p><strong>Habitat:</strong> {animal.habitat}</p>
      <p><strong>País de Origem:</strong> {animal.paisOrigem}</p>

      <br />

      {/* BOTÃO EDITAR */}
      <Link to={`/animals/edit/${animal.id}`}>
        <button>Editar</button>
      </Link>

      {/* BOTÃO PDF */}
      <a
        href={`http://localhost:5000/api/Animais/${animal.id}/pdf`}
        target="_blank"
        rel="noreferrer"
      >
        <button style={{ marginLeft: 10 }}>Gerar PDF</button>
      </a>

      <br /><br />

      {/* VOLTAR */}
      <Link to="/animals">
        <button>Voltar</button>
      </Link>
    </div>
  );
}
