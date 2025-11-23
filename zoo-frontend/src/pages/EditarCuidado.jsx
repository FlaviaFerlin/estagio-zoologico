import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditarCuidado() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cuidado, setCuidado] = useState({
    nome: "",
    descricao: "",
    frequencia: "",
    data: "",
    animalId: 0,
  });

  const [animals, setAnimals] = useState([]);

  // Carrega cuidado + animais
  useEffect(() => {
    // Carregar cuidado
    fetch(`http://localhost:5000/api/Cuidados/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCuidado({
          nome: data.nome || "",
          descricao: data.descricao || "",
          frequencia: data.frequencia || "",
          data: data.data ? data.data.split("T")[0] : "",
          animalId: Number(data.animalId) || 0,
        });
      })
      .catch(() => alert("Erro ao carregar cuidado"));

    // Carregar lista de animais
    fetch("http://localhost:5000/api/Animals")
      .then((res) => res.json())
      .then((data) => setAnimals(data))
      .catch(() => setAnimals([]));
  }, [id]);

  function handleChange(e) {
    setCuidado({
      ...cuidado,
      [e.target.name]:
        e.target.name === "animalId" ? Number(e.target.value) : e.target.value,
    });
  }

  const salvar = (e) => {
    e.preventDefault();

    const payload = {
      id: Number(id),
      nome: cuidado.nome,
      descricao: cuidado.descricao,
      frequencia: cuidado.frequencia,
      data: cuidado.data,
      animalId: Number(cuidado.animalId),
    };

    fetch(`http://localhost:5000/api/Cuidados/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (res.ok) {
          alert("Cuidado atualizado!");
          navigate("/care"); // ✔ rota certa
        } else {
          alert("Erro ao atualizar");
        }
      })
      .catch(() => alert("Erro"));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Editar Cuidado</h2>

      <form onSubmit={salvar}>
        <label>Nome:</label>
        <input
          name="nome"
          value={cuidado.nome}
          onChange={handleChange}
        />
        <br /><br />

        <label>Descrição:</label>
        <input
          name="descricao"
          value={cuidado.descricao}
          onChange={handleChange}
        />
        <br /><br />

        <label>Frequência:</label>
        <input
          name="frequencia"
          value={cuidado.frequencia}
          onChange={handleChange}
        />
        <br /><br />

        <label>Data:</label>
        <input
          type="date"
          name="data"
          value={cuidado.data}
          onChange={handleChange}
        />
        <br /><br />

        <label>Animal:</label>
        <select
          name="animalId"
          value={cuidado.animalId}
          onChange={handleChange}
        >
          <option value="0">Selecione um animal</option>

          {animals.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nome}
            </option>
          ))}
        </select>
        <br /><br />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default EditarCuidado;
