import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { useEffect, useState } from 'react';
import { db } from "./firebase";
import { ProductForm } from './ProductForm.jsx';
import { TarjetaProducto } from './TarjetaProducto.jsx';
import { FaSearch } from 'react-icons/fa';

export function ItemListContainer() {
    const [products, setProducts] = useState([]);
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    const obtenerProductos = () => {
        const productosRef = collection(db, "01");
        getDocs(productosRef)
            .then((resp) => {
                const catalogoFirebase = resp.docs.map((doc) => {
                    return { id: doc.id, ...doc.data() };
                });
                setProducts(catalogoFirebase);
            })
            .catch((error) => console.log("Error al cargar Firebase:", error));
    };

    useEffect(() => {
        obtenerProductos();
    }, []);

    const guardarProducto = async (datos) => {
        if (productoAEditar) {
            const productoRef = doc(db, "01", productoAEditar.id);
            await updateDoc(productoRef, {
                Nombre: datos.nombre,
                Precio: datos.precio
            });
            setProductoAEditar(null);
        } else {
            const productosRef = collection(db, "01");
            await addDoc(productosRef, {
                Nombre: datos.nombre,
                Precio: datos.precio
            });
        }
        obtenerProductos();
    };

    const eliminarProducto = async (id) => {
        const confirmar = confirm("¿Seguro que querés eliminar este producto?");

        if (confirmar) {
            const productoRef = doc(db, "01", id);
            await deleteDoc(productoRef);
            obtenerProductos();
        }
    };

    const productosFiltrados = products.filter((producto) =>
        producto.Nombre?.toLowerCase().includes(busqueda.toLowerCase())
    );

    const [paginaActual, setPaginaActual] = useState(1);
    
    const productosPorPagina = 6;
    const indiceUltimo = paginaActual * productosPorPagina;
    const indicePrimero = indiceUltimo - productosPorPagina;
    const productosActuales = productosFiltrados.slice(indicePrimero, indiceUltimo);
    const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
    const cambiarPagina = (numeroPagina) => {
        setPaginaActual(numeroPagina);
    }
    return (
        <section className="container">
            <ProductForm
                alEnviar={guardarProducto}
                productoAEditar={productoAEditar}
            />

            <div className="input-group mb-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
                <span className="input-group-text"><FaSearch /></span>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar producto..."
                    value={busqueda}
                    onChange={(e) => {
                        setBusqueda(e.target.value);
                        setPaginaActual(1);
                    }}
                />
            </div>

            <div className="row g-4">

                <button style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', padding: '10px', backgroundColor: '#333', color: 'white', alignItems: 'center', textAlign: 'center' }}
                    className="btn btn-outline-primary"
                    onClick={() => setPaginaActual(paginaActual + 1)}
                    disabled={paginaActual === totalPaginas || totalPaginas === 0}
                >
                    Siguiente
                </button>    

                <button style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', padding: '10px', backgroundColor: '#333', color: 'white', alignItems: 'center', textAlign: 'center' }}
                    className="btn btn-outline-primary"
                    onClick={() => setPaginaActual(paginaActual - 1)}
                    disabled={paginaActual === 1}
                >
                    Anterior
                </button>

                <span style={{ margin: '0 10px' }}>Página {paginaActual} de {totalPaginas}</span>

                {productosFiltrados.length === 0 && (
                    <p style={{ textAlign: 'center', width: '100%' }}>No se encontraron productos.</p>
                )}

                {productosActuales.map((producto) => (
                    <div key={producto.id} className="col-12 col-md-6 col-lg-4">
                        <TarjetaProducto
                            id={producto.id}
                            imagen={producto.Imagen}
                            nombre={producto.Nombre}
                            precio={producto.Precio}
                            editar={() => setProductoAEditar(producto)}
                            eliminar={() => eliminarProducto(producto.id)}
                        />
                    </div>
                ))}
            </div>

                <button style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', padding: '10px', backgroundColor: '#333', color: 'white', alignItems: 'center', textAlign: 'center' }}
                    className="btn btn-outline-primary"
                    onClick={() => setPaginaActual(paginaActual + 1)}
                    disabled={paginaActual === totalPaginas || totalPaginas === 0}
                >
                    Siguiente
                </button>

                <button style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', padding: '10px', backgroundColor: '#333', color: 'white', alignItems: 'center', textAlign: 'center' }}
                    className="btn btn-outline-primary"
                    onClick={() => setPaginaActual(paginaActual - 1)}
                    disabled={paginaActual === 1}
                >
                    Anterior
                </button>

        </section>

    );
}