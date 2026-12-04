import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [carrito, setCarrito] = useState([]);

    const addToCart = (producto, cantidad = 1 ) => {

        const cantidadValida = Number(cantidad) || 1;
        setCarrito([...carrito, { ...producto, cantidad: cantidadValida }]);
    };

    carrito.filter(producto => producto.id !== producto.id);

    const eliminarDelCarrito = (id) => {
            setCarrito(carrito.filter(producto => producto.id !== id));
        };

        const vaciarCarrito = () => {
            setCarrito([]);
        };

    return (
        <CartContext.Provider value={{ carrito, addToCart, eliminarDelCarrito, vaciarCarrito }}>
            {children}
        </CartContext.Provider>
    );

    
}