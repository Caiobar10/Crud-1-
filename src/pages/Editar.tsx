import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Editar() {
  const navigate = useNavigate();
  const { id } = useParams(); // pega o ID da URL

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");

  // refs para navegar com Enter
  const cpfRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  // 🔹 Carregar usuário ao abrir a tela
  useEffect(() => {
    axios
      .get(`http://localhost:3001/usuarios/${id}`)
      .then((res) => {
        setNome(res.data.nome);
        setCpf(res.data.cpf);
        setEmail(res.data.email);
      })
      .catch((err) => console.error("Erro ao buscar usuário:", err));
  }, [id]);

  // 🔹 Atualizar usuário
  function atualizar(e: any) {
    e.preventDefault();

    axios
      .put(`http://localhost:3001/usuarios/${id}`, {
        nome,
        cpf,
        email,
      })
      .then(() => navigate("/"))
      .catch((err) => console.error("Erro ao atualizar usuário:", err));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Editar usuário</h1>

      <form
        onSubmit={atualizar}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "350px",
        }}
      >
        {/* NOME */}
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              cpfRef.current?.focus();
            }
          }}
        />

        {/* CPF */}
        <input
          ref={cpfRef}
          type="text"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              emailRef.current?.focus();
            }
          }}
        />

        {/* EMAIL */}
        <input
          ref={emailRef}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submitRef.current?.focus();
            }
          }}
        />

        {/* BOTÃO */}
        <button ref={submitRef} type="submit">
          Atualizar
        </button>

        <Link to="/">Voltar</Link>
      </form>
    </div>
  );
}