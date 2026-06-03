import express, {Request, Response} from "express"
import cors from "cors"

type Usuario = {
    id: number
    nome: string;
    cpf: string;
    email: string;
};

const app = express();

app.use(cors());
app.use(express.json());

let usuarios: Usuario[] = [
    {
    id: 1,
    nome: "Caio",
    cpf: "454.155.555-55",
    email: "caiobar10@gmail.com",
    },
];
//GET - Listar dados

app.get("/usuarios", (req: Request, res: Response)=> {
    res.json(usuarios);
});

//GET Buscar por id

app.get("/usuarios/:id",  (req: Request, res: Response)=> {
    const id = Number(req.params.id);
    const usuario = usuarios.find((u) => u.id === id);

    if (!usuario) {
        return res.status(404).json({ mensagem: "Usuario não encontrado"});
    }
    
    res.json(usuario);
});

//POST - Criar 

app.post("/usuarios", (req: Request, res: Response)=> {
    const {nome, cpf, email} = req.body;
    const novoUsuario: Usuario = {
        id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
        nome,
        cpf,
        email,
    };
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

// PUT - Atualizar´

app.put("/usuarios/:id", (req: Request, res: Response)=> { 
    const id = Number(req.params.id);
    const index = usuarios.findIndex((u) => u.id === id);

    if(index === -1) {
        return res.status(404).json({ mensagem: "Usuário não encontrado"});
    }

    const { nome, cpf, email } = req.body;

    usuarios[index] = {
        id,
        nome,
        cpf,
        email,
    };

    res.json(usuarios[index]);
});

app.delete("/usuarios/:id", (req: Request, res: Response)=> {
    const id = Number(req.params.id);
    const index = usuarios.findIndex((u)=> u.id === id);

    if (index === -1){
        return res.status(404).json({ mensagem: "Usuário não encontrado"});
    }

    usuarios.splice(index, 1);

    res.json({ mensagem: "Usuário excluido com sucesso "})
});

app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
});