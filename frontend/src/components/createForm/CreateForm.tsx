
import { createSchema } from "../../app/schemas/create.schema";
import { create } from "../../services/auth.services";
import { useNavigate, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import "../loginForm/LoginForm.css";

export default function CreateForm()
{

    const navigate = useNavigate();
    useEffect(() => {
            if (localStorage.getItem("token")) {
                navigate("/", { replace: true });
            }
        }, [navigate]);

    const [email, setEmail] =  useState("");
    const [senha, setSenha] =  useState("");
    const [confSenha,setConfSenha] = useState("");

    async function handleSubmit(e : React.SyntheticEvent)
    {
        
        e.preventDefault();
        
        const result = createSchema.safeParse({
            email,
            senha,
            confSenha,
        });

        if (!result.success) {
            toast.error(
                result.error.issues[0].message
            );

            return;
        }
        try {
            await create({email,senha});
            toast.success("Usuário criado com sucesso");
            navigate('/login');  
        } catch (error) {
            toast.error("Erro ao criar usuário");
        }
    }

    return(

        <form onSubmit={handleSubmit} className="login-form">
            <h2>Cadastre-se no Diário de Cafés!</h2>
            <div className="div-input">
                <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email"
                />
            </div>
            <div className="div-input">
                <input 
                type="password" 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Senha"
                aria-label="Senha"
                />
            </div>
            <div className="div-input">
                <input type="password"
                    value={confSenha}
                    onChange={(e) => setConfSenha(e.target.value)}
                    placeholder="Confirmar Senha"
                    aria-label="Confirmar Senha" 
                />
            </div>

            <button>Criar Conta</button>
            <p style={{ textAlign: "center" }}>Já tem uma conta? <Link to="/login">Faça o login</Link>
</p>
        </form>
    )


}