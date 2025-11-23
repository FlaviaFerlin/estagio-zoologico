import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateAnimal() {
  const navigate = useNavigate();

  const [animal, setAnimal] = useState({
    nome: "",
    descricao: "",
    dataNascimento: "",
    especie: "",
    habitat: "",
    paisOrigem: "",
    imagem: null
  });

  function handleChange(e) {
    setAnimal({ ...animal, [e.target.name]: e.target.value });
  }

  function escolherImagem(especie) {
    if (!especie) return null;

    const nome = especie.toLowerCase();

    if (nome.includes("leão")) return "/images/leao.webp";
    if (nome.includes("tigre")) return "/images/tigre.jpg";
    if (nome.includes("zebra")) return "/images/zebra.jpg";
    if (nome.includes("girafa")) return "/images/girafa.webp";

    return null; // espécie desconhecida
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const imagemFinal = escolherImagem(animal.especie);

    const animalParaEnviar = {
      ...animal,
      imagem: imagemFinal
    };

    try {
      const res = await fetch("http://localhost:5000/api/Animais", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(animalParaEnviar)
      });

      if (res.ok) {
        alert("Animal cadastrado com sucesso!");
        navigate("/animals");
      } else {
        alert("Erro ao cadastrar o animal.");
      }
    } catch (err) {
      alert("Erro ao conectar à API.");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Cadastrar Animal</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 420
        }}
      >
        <input name="nome" placeholder="Nome" onChange={handleChange} />

        <textarea
          name="descricao"
          placeholder="Descrição"
          onChange={handleChange}
        />

        <input type="date" name="dataNascimento" onChange={handleChange} />

        <input name="especie" placeholder="Espécie" onChange={handleChange} />

        <input name="habitat" placeholder="Habitat" onChange={handleChange} />

        <input
          name="paisOrigem"
          placeholder="País de Origem"
          onChange={handleChange}
        />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
