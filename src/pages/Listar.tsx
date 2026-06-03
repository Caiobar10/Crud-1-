import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import type { Usuario } from "../types/Usuario";

export default function Listar() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  function carregar() {
    axios
      .get<Usuario[]>("http://localhost:3001/usuarios")
      .then((res) => setUsuarios(res.data))
      .catch((err) => console.error("Erro ao buscar usuários:", err));
  }

  useEffect(() => {
    carregar();
  }, []);

  function deletar(id: number) {
    axios
      .delete(`http://localhost:3001/usuarios/${id}`)
      .then(() => carregar())
      .catch((err) => console.error("Erro ao deletar usuário:", err));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Usuários</h1>

      <Link to="/novo">
        <button>Novo usuário</button>
      </Link>

      <table
        border={1}
        cellPadding={10}
        style={{ marginTop: "20px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>CPF</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nome}</td>
              <td>{usuario.cpf}</td>
              <td>{usuario.email}</td>
              <td>
                <Link to={`/editar/${usuario.id}`}>
                  <button>Editar</button>
                </Link>

                <button
                  onClick={() => deletar(usuario.id)}
                  style={{ marginLeft: "8px" }}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}

          {usuarios.length === 0 && (
            <tr>
              <td colSpan={5}>Nenhum usuário cadastrado.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}