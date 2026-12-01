import { useState, useEffect } from 'react'
export function ProductForm({ alEnviar, loading, productoAEditar }) {

    const [nombre, setNombre] = useState("")
    const [precio, setPrecio] = useState("")

    useEffect(() => {
        if (productoAEditar) {
            setNombre(productoAEditar.Nombre);
            setPrecio(productoAEditar.Precio);
        } else {
            setNombre("");
            setPrecio("");
        }
    }, [productoAEditar]);


    const manejarSubmit = (evento) => {
        evento.preventDefault();
        if (nombre === "" || precio <= 0) {
            alert("El nombre no puede estar vacío y el precio debe ser mayor a 0");
            return;
        }
        alEnviar({ nombre: nombre, precio: Number(precio) });
    };

    return (
        <form onSubmit={manejarSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '300px' }}>
            <h3>{productoAEditar ? 'Editar Producto' : 'Agregar Producto'}</h3>

            <input type="text"
                placeholder="Nombre del producto"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required />

            <input type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                required />

            <input type="file" />

            <button
                type="submit"
                disabled={loading}
                style={{
                    padding: '10px',
                    backgroundColor: loading ? '#ccc' : '#007BFF',
                    color: 'white',
                    cursor: loading ? 'not-allowed' : 'pointer'
                }}
            >
                <h3>{productoAEditar ? 'Editar Producto' : 'Agregar Producto'}</h3>
            </button>
        </form>
    );
}