import { useState, useEffect } from "react";

export default function CreateCare() {
  const [care, setCare] = useState({
    nome: "",
    descricao: "",
    frequencia: "",
    data: "",
    animalId: 0,
  });

  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/Animais")
      .then((res) => res.json())
      .then((data) => setAnimals(data))
      .catch(() => setAnimals([]));
  }, []);

  function handleChange(e) {
    setCare({
      ...care,
      [e.target.name]:
        e.target.name === "animalId"
          ? Number(e.target.value)
          : e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (care.animalId === 0) {
      alert("Selecione um animal!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/Cuidados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(care),
      });

      if (response.ok) {
        // ⛔ REMOVER ALERT (esse era o problema)
        console.log("Cuidado cadastrado com sucesso!");

        // Apenas atualiza os campos, sem recarregar a página
        setCare({
          nome: "",
          descricao: "",
          frequencia: "",
          data: "",
          animalId: 0,
        });
      } else {
        console.error("Erro ao cadastrar o cuidado.");
      }
    } catch (err) {
      console.error("Erro ao conectar à API.");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Cadastrar Cuidado</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 420,
        }}
      >
        <input
          name="nome"
          placeholder="Nome"
          value={care.nome}
          onChange={handleChange}
        />

        <input
          name="frequencia"
          placeholder="Frequência"
          value={care.frequencia}
          onChange={handleChange}
        />

        <textarea
          name="descricao"
          placeholder="Descrição"
          value={care.descricao}
          onChange={handleChange}
        />

        <label>Data:</label>
        <input
          type="date"
          name="data"
          value={care.data}
          onChange={handleChange}
        />

        <label>Animal:</label>
        <select
          name="animalId"
          value={care.animalId}
          onChange={handleChange}
        >
          <option value="0">Selecione um animal</option>
          {animals.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nome}
            </option>
          ))}
        </select>

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
