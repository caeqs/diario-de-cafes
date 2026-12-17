import { loginSchema } from "../../app/schemas/login.schema";
import { login } from "../../services/auth.services";
import { useNavigate, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import "./LoginForm.css";

export default function LoginForm() {
    const navigate = useNavigate();

    // se já estiver logado, redireciona para a home
    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/", { replace: true });
        }
    }, [navigate]);


    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    async function handleSubmit(e: React.SyntheticEvent) {
        e.preventDefault();

        const result = loginSchema.safeParse({ email, senha });
        
        if (!result.success) {
            toast.error(result.error.issues[0].message);
            return;
        }

        try {
            const data: any = await login({ email, senha });
            localStorage.setItem("token", data.token);
            if (data.usuario) {
                localStorage.setItem("usuarioId", String(data.usuario.id));
                localStorage.setItem("nomeUsuario", data.usuario.nomeUsuario);
            }
            toast.success("Login realizado");
            navigate("/");
        } catch {
            toast.error("Usuário ou senha inválidos");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h2>Entrar no Diário de Cafés</h2>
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

            <button type="submit">Entrar</button>

            <p style={{ textAlign: "center" }}>
                Não tem conta? <Link to="/cadastro">Cadastre-se aqui</Link>
            </p>
        </form>
    );
}