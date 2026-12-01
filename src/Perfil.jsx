import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export function Perfil() {
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();
    
    const manejarLogout = async () => {
        navigate("/");
        await logout( );
        
    };

    return (
        <section style={{ textAlign: "center", marginTop: "40px" }}>
            <h2>¡Hola de nuevo, { usuario?.email }!</h2>
            
            <button onClick={ manejarLogout } style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px" }}>
                Cerrar Sesión
            </button>
        </section>
    );
}