import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/");
        } catch (error) {
            console.log("Error al iniciar sesión:", error.code, error.message);
            alert("Correo o contraseña incorrectos");
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await register(email, password);
            navigate("/");
        } catch (error) {
            console.log("Error al registrarse:", error.code, error.message);
            alert("No se pudo registrar el usuario");
        }
    };

    return (
        <form style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px", margin: "40px auto" }}>
            <h2>Acceso</h2>
            <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button
                type="button"
                onClick={handleLogin}
                style={{ padding: "10px", backgroundColor: "#007BFF", color: "white", border: "none", cursor: "pointer" }}
            >
                Ingresar
            </button>
            <button
                type="button"
                onClick={handleRegister}
                style={{ padding: "10px", backgroundColor: "#28a745", color: "white", border: "none", cursor: "pointer" }}
            >
                Registrarse
            </button>
        </form>
    );
}