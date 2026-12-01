import { Link } from 'react-router-dom';
import { CartWidget } from './CartWidget.jsx';
import { useAuth } from './AuthContext.jsx';
import { FaShoppingCart } from 'react-icons/fa';

export function NavBar() {

    const { usuario, logout } = useAuth();

    return (
        <nav style={{ display: 'flex', flexWrap: 'wrap' , gap: '20px', padding: '10px', backgroundColor: '#333', color: 'white', alignItems: 'center'}}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link>
            <Link to="/productos" style={{ color: 'white', textDecoration: 'none' }}>Productos</Link>
            <Link to="/carrito" style={{ color: 'white', textDecoration: 'none' }}>
                Carrito <FaShoppingCart style={{ marginLeft: '5px' }} />
                <CartWidget />
            </Link>

            {usuario ? (
                <button onClick={logout} className="btn btn-outline-light btn-sm ms-auto">
                    Cerrar Sesión ({usuario.email})
                </button>
            ) : (
                <Link to="/login" className="btn btn-outline-light btn-sm ms-auto">
                    Iniciar Sesión
                </Link>
            )}

        </nav>
    );
}