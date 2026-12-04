import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ProductForm } from "./ProductForm.jsx";
import { TarjetaProducto } from "./TarjetaProducto.jsx";
import { ConfirmModal } from "./ConfirmModal.jsx";
import { FaSearch } from "react-icons/fa";

export function ItemListContainer() {
    const [products, setProducts] = useState([]);
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [idAEliminar, setIdAEliminar] = useState(null);

    const obtenerProductos = async () => {
        setCargando(true);
        setErrorMsg("");
        try {
            const productosRef = collection(db, "01");
            const resp = await getDocs(productosRef);
            const catalogoFirebase = resp.docs.map((documento) => ({
                id: documento.id,
                ...documento.data(),
            }));
            setProducts(catalogoFirebase);
        } catch (error) {
            console.error("Error al cargar Firebase:", error);
            setErrorMsg("No se pudieron cargar los productos. Intentá nuevamente.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerProductos();
    }, []);

    const guardarProducto = async (datos) => {
        setCargando(true);
        setErrorMsg("");
        try {
            if (productoAEditar) {
                const productoRef = doc(db, "01", productoAEditar.id);
                await updateDoc(productoRef, {
                    Nombre: datos.nombre,
                    Precio: datos.precio,
                });
                setProductoAEditar(null);
            } else {
                const productosRef = collection(db, "01");
                await addDoc(productosRef, {
                    Nombre: datos.nombre,
                    Precio: datos.precio,
                });
            }
            await obtenerProductos();
        } catch (error) {
            console.error("Error al guardar producto:", error);
            setErrorMsg("Ocurrió un error al guardar el producto.");
            setCargando(false);
        }
    };

    const confirmarEliminacion = async () => {
        if (!idAEliminar) return;
        setCargando(true);
        setErrorMsg("");
        try {
            const productoRef = doc(db, "01", idAEliminar);
            await deleteDoc(productoRef);
            setIdAEliminar(null);
            await obtenerProductos();
        } catch (error) {
            console.error("Error al eliminar producto:", error);
            setErrorMsg("No se pudo eliminar el producto.");
            setCargando(false);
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

    return (
        <section className="container">
            <ProductForm
                alEnviar={guardarProducto}
                productoAEditar={productoAEditar}
                loading={cargando}
            />

            {errorMsg && (
                <div className="alert alert-danger text-center" role="alert">
                    {errorMsg}
                </div>
            )}

            <div className="input-group mb-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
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

            {cargando ? (
                <div className="d-flex justify-content-center my-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    <div className="d-flex align-items-center gap-2">
                        <button
                            className="btn btn-outline-primary"
                            onClick={() => setPaginaActual(paginaActual - 1)}
                            disabled={paginaActual === 1}
                        >
                            Anterior
                        </button>
                        <span>Página {paginaActual} de {totalPaginas || 1}</span>
                        <button
                            className="btn btn-outline-primary"
                            onClick={() => setPaginaActual(paginaActual + 1)}
                            disabled={paginaActual === totalPaginas || totalPaginas === 0}
                        >
                            Siguiente
                        </button>
                    </div>

                    {productosFiltrados.length === 0 && (
                        <p style={{ textAlign: "center", width: "100%" }}>No se encontraron productos.</p>
                    )}

                    {productosActuales.map((producto) => (
                        <div key={producto.id} className="col-12 col-md-6 col-lg-4">
                            <TarjetaProducto
                                id={producto.id}
                                imagen={producto.Imagen}
                                nombre={producto.Nombre}
                                precio={producto.Precio}
                                editar={() => setProductoAEditar(producto)}
                                eliminar={() => setIdAEliminar(producto.id)}
                            />
                        </div>
                    ))}
                </div>
            )}

            <ConfirmModal
                open={Boolean(idAEliminar)}
                title="Eliminar producto"
                message="¿Seguro que querés eliminar este producto de la tienda?"
                onConfirm={confirmarEliminacion}
                onCancel={() => setIdAEliminar(null)}
            />
        </section>
    );
}