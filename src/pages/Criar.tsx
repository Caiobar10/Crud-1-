import { useRef, useState } from "react";
import axios from "axios";
import {Link, useNavigate} from "react-router-dom";

export default function Criar() {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const[cpf, setCpf] = useState("");
    const[email, setEmail] = useState("");

    const cpfRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const submitRef = useRef<HTMLButtonElement>(null);

    function salvar(e: any){
        e.preventDefault();

        axios 
         .post("http://localhost:3001/usuarios", {
            nome,
            cpf,
            email,

    })
    .then(()=> navigate("/"))
    .catch((err)=> console.error("Erro ao criar usuário:", err));
}

return(
    <div style={{padding: "20px"}}>
        <h1>Criar usuário</h1>

        <form onSubmit={salvar}
        style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "350px",

        }}
        >
            <input 
            type="text"
            placeholder="Nome"
            value={nome} 
            onChange={(e)=> setNome(e.target.value)}
            onKeyDown={(e)=>{
                if (e.key === "Enter") {
                    e.preventDefault();
                    cpfRef.current?.focus();
                }
            }}
            />

            <input
            ref={cpfRef}
            type="text"
            placeholder="CPF"
            value={cpf}
            onChange={(e)=> setCpf(e.target.value)}
            onKeyDown={(e)=> {
                if (e.key === "Enter") {
                    e.preventDefault();
                    emailRef.current?.focus();
                }
            }}
            />
            
            <input
            ref={(emailRef)}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            onKeyDown={(e)=> {
                if (e.key === "Enter"){
                    e.preventDefault();
                    submitRef.current?.focus();
                }
            }}
            />


            <button ref={submitRef} type="submit">Salvar</button>
            <Link to ="/">Voltar</Link>
        </form>
    </div>

);
} 