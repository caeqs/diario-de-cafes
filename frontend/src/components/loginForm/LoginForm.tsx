import { loginSchema } from "../../schemas/login.schema";
import { login } from "../../services/auth.services";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { toast } from "sonner";
import "./LoginForm.css";

export default function LoginForm()
{
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    async function handleSubmit(e: React.SyntheticEvent)
    {
        e.preventDefault();

        const result = loginSchema.safeParse({ email, senha });

        if (!result.success) {
            toast.error(result.error.issues[0].message);
            return;
        }

        try {
            await login({ email, senha });
            toast.success("Login realizado");
            navigate("/");
        } catch {
            toast.error("Usuário ou senha inválidos");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <img
                src="/logo-tmdb.svg"
                alt="Logo TMDB"
                width={200}
                height={40}
                className="logo-img"
            />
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

            <button>Entrar</button>
        </form>
    );
}