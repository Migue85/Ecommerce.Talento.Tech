import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const manejarLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/");
        } catch (error) {
            console.log("Error de Firebase:", error.code, error.message);
            alert("Correo o contraseña incorrectos");
        }
    };

    return (
        <form onSubmit={manejarLogin} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px", margin: "40px auto" }}>
            <h2>Iniciar Sesión</h2>
            <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" style={{ padding: "10px", backgroundColor: "#007BFF", color: "white" }}>Ingresar</button>
        </form>
    );
}   