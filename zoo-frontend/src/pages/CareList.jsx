import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CareList() {
  const [careList, setCareList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCare();
  }, []);

  async function fetchCare() {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/Cuidados"); // ✔ Corrigido

      if (!res.ok) {
        setCareList([]);
        return;
      }

      const data = await res.json();
      setCareList(data);
    } catch (err) {
      console.error(err);
      setCareList([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Excluir cuidado?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/Cuidados/${id}`, // ✔ Corrigido
        { method: "DELETE" }
      );

      if (res.ok) fetchCare();
      else alert("Erro ao excluir");
    } catch {
      alert("Erro");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Cuidados</h2>

        {/* ✔ Corrigido: rota correta */}
        <Link to="/care/create" className="btn-add">
          + Novo Cuidado
        </Link>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : careList.length === 0 ? (
        <p>Nenhum cuidado cadastrado.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
          <thead style={{ background: "#0d6efd", color: "white" }}>
            <tr>
              <th style={{ padding: 8 }}>Nome</th>
              <th style={{ padding: 8 }}>Frequência</th>
              <th style={{ padding: 8 }}>Descrição</th>
              <th style={{ padding: 8 }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {careList.map((c) => (
              <tr key={c.id}>
                <td style={{ padding: 8 }}>{c.nome}</td>
                <td style={{ padding: 8 }}>{c.frequencia}</td>
                <td style={{ padding: 8 }}>{c.descricao}</td>
                <td style={{ padding: 8 }}>
                  {/* ✔ Corrigido: rota correta */}
                  <Link to={`/care/edit/${c.id}`} style={{ marginRight: 8 }}>
                    Editar
                  </Link>

                  <button
                    onClick={() => handleDelete(c.id)}
                    style={{
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: 6
                    }}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
