import { useState, useEffect } from 'react';

export function ProductForm({ alEnviar, loading, productoAEditar }) {
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [errorForm, setErrorForm] = useState("");

    useEffect(() => {
        if (productoAEditar) {
            setNombre(productoAEditar.Nombre ?? "");
            setPrecio(productoAEditar.Precio ?? "");
        } else {
            setNombre("");
            setPrecio("");
        }
        setErrorForm("");
    }, [productoAEditar]);

    const manejarSubmit = (evento) => {
        evento.preventDefault();
        const precioNum = Number(precio);

        if (nombre.trim() === "" || Number.isNaN(precioNum) || precioNum <= 0) {
            setErrorForm("El nombre es obligatorio y el precio debe ser mayor a 0.");
            return;
        }

        setErrorForm("");
        alEnviar({ nombre: nombre.trim(), precio: precioNum });
    };

    return (
        <form
            onSubmit={manejarSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '320px', margin: '0 auto 24px' }}
        >
            <h3>{productoAEditar ? 'Editar Producto' : 'Agregar Producto'}</h3>

            {errorForm && (
                <div className="alert alert-danger py-2" role="alert">
                    {errorForm}
                </div>
            )}

            <input
                type="text"
                className="form-control"
                placeholder="Nombre del producto"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
            />

            <input
                type="number"
                className="form-control"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                required
            />

            <input type="file" className="form-control" />

            <button
                type="submit"
                disabled={loading}
                style={{
                    padding: '10px',
                    backgroundColor: loading ? '#ccc' : '#007BFF',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: loading ? 'not-allowed' : 'pointer'
                }}
            >
                {loading ? 'Guardando...' : productoAEditar ? 'Guardar Cambios' : 'Agregar Producto'}
            </button>
        </form>
    );
}