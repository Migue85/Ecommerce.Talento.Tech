import { useParams } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext.jsx';
import {db} from "./firebase";
import { doc, getDoc } from "firebase/firestore";

export function DetalleProducto() {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);
    
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        const obtenerProducto = async () => {
            try {
                const docRef = doc(db, "01", id);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setProducto(docSnap.data());
                    setproducto({ id: docSnap.id, ...docSnap.data() });
                }
            } catch (error) {
                console.error("Error buscando el detalle:", error);
            }
        };
        obtenerProducto();
    }, [id]);

    const manejarAgregarAlCarrito = () => {
        if (producto) {
            addToCart({
                id: id,
                nombre: producto.Nombre,
                precio: producto.Precio,
                imagen: producto.Imagen,
            }), 1;
        }
    };

    if (!producto) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Cargando información de la figura...</div>;
    }

    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2>Detalle de la Figura</h2>
            
            <img src={producto.Imagen} alt={producto.Nombre
            } style={{ width: '300px', borderRadius: '10px' }} />
            
            <h3>{producto.Nombre}</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
                {producto.Precio.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' })}
            </p>
            
            <button 
                onClick={manejarAgregarAlCarrito}
                style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', marginTop: '20px', fontSize: '16px' }}
            >
                Agregar al carrito 🛒
            </button>
        </div>
    );
}