import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditAnimal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState({
    nome: "",
    descricao: "",
    dataNascimento: "",
    especie: "",
    habitat: "",
    paisOrigem: "",
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/animais/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data) return;
        setAnimal({
          nome: data.nome || "",
          descricao: data.descricao || "",
          dataNascimento: data.dataNascimento ? data.dataNascimento.split("T")[0] : "",
          especie: data.especie || "",
          habitat: data.habitat || "",
          paisOrigem: data.paisOrigem || "",
        });
      })
      .catch((err) => console.error(err));
  }, [id]);

  function handleChange(e) {
    setAnimal({ ...animal, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    fetch(`http://localhost:5000/api/animais/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: Number(id), ...animal }),
    })
      .then((r) => {
        if (r.ok) {
          alert("Atualizado");
          navigate("/animais");
        } else alert("Erro");
      })
      .catch(() => alert("Erro"));
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Editar Animal</h2>
      <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:8, maxWidth:420 }}>
        <input name="nome" placeholder="Nome" value={animal.nome} onChange={handleChange} />
        <textarea name="descricao" placeholder="Descrição" value={animal.descricao} onChange={handleChange} />
        <input type="date" name="dataNascimento" value={animal.dataNascimento} onChange={handleChange} />
        <input name="especie" placeholder="Espécie" value={animal.especie} onChange={handleChange} />
        <input name="habitat" placeholder="Habitat" value={animal.habitat} onChange={handleChange} />
        <input name="paisOrigem" placeholder="País de Origem" value={animal.paisOrigem} onChange={handleChange} />
        <div style={{ marginTop:8 }}>
          <button type="submit">Salvar</button>
        </div>
      </form>
    </div>
  );
}
