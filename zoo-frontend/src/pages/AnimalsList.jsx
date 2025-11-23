import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AnimalsList() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    async function loadAnimals() {
      try {
        const res = await fetch("http://localhost:5000/api/Animais");
        const data = await res.json();
        setAnimals(data);
      } catch (err) {
        console.error("Erro ao carregar animais:", err);
      }
    }

    loadAnimals();
  }, []);

  function getImage(especie) {
    if (!especie) return "/images/placeholder.png";

    const nome = especie.toLowerCase();

    if (nome.includes("leão")) return "/images/leao.webp";
    if (nome.includes("tigre")) return "/images/tigre.jpg";
    if (nome.includes("girafa")) return "/images/girafa.webp";
    if (nome.includes("zebra")) return "/images/zebra.jpg";

    return "/images/placeholder.png";
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Lista de Animais</h2>

      <Link to="/animals/create">
        <button style={{ marginBottom: 20 }}>Cadastrar Animal</button>
      </Link>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        {animals.map((animal) => (
          <div
            key={animal.id}
            style={{
              width: 280,
              padding: 15,
              border: "1px solid #ddd",
              borderRadius: 8,
              background: "#fff",
            }}
          >
            {/* IMAGEM AUTOMÁTICA */}
            <img
              src={animal.imagem || getImage(animal.especie)}
              alt={animal.nome}
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                background: "#eee",
                borderRadius: 8,
              }}
            />

            <h3 style={{ marginTop: 10 }}>{animal.nome}</h3>
            <p>
              <strong>Espécie:</strong> {animal.especie}
            </p>

            <Link to={`/animals/${animal.id}`}>
              <button>Detalhes</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
