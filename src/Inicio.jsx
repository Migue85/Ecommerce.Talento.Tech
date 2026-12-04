import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from 'react';
import { db } from "./firebase";
import { TarjetaProducto } from './TarjetaProducto';

export function Inicio() {
    const [destacados, setDestacados] = useState([]);
    const [destacados2, setDestacados2] = useState([]);
    
    useEffect(() => {
        const fetchDestacados = async () => {
            const querySnapshot = await getDocs(collection(db, "01"));
            const destacadosData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setDestacados(destacadosData.slice(0, 3));
        };

        fetchDestacados();
    }, []);

    useEffect(() => {
        const fetchDestacados2 = async () => {
            const querySnapshot = await getDocs(collection(db, "01"));
            const destacadosData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setDestacados2(destacadosData.slice(4, 7));
        };
        fetchDestacados2();
    }, []);

    return (
        <section className="container py-4">
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Productos Destacados</h2>


            <div className="row g-4 justify-content-center">
                {destacados.map((producto) => (
                    <div key={producto.id} className="col-12 col-md-4">
                        <TarjetaProducto
                            id={producto.id}
                            imagen={producto.Imagen}
                            nombre={producto.Nombre}
                            precio={producto.Precio}
                        />
                    </div>
                ))}
            </div>

            <div className="row g-4 justify-content-center">
                {destacados2.map((producto) => (
                    <div key={producto.id} className="col-12 col-md-4">
                        <TarjetaProducto
                            id={producto.id}
                            imagen={producto.Imagen}
                            nombre={producto.Nombre}
                            precio={producto.Precio}
                        />
                    </div>
                ))}
            </div>



        </section >
    );
}

/*<TarjetaProducto 
                        id="1"
                        imagen="https://images.bigbadtoystore.com/images/product/124418/d83017fe-2d0d-4114-ad96-379daba6855a/original.jpg"
                        nombre="Miles Morales MMS710 1/6 Scale" 
                        precio="$752.876,25" 
                    />
  */