import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaStar, FaRegStar, FaEye, FaEdit, FaTrash } from 'react-icons/fa';

const CardContainer = styled.div`
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 16px;
    text-align: center;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    height: 100%;
`;

export function TarjetaProducto({ id, imagen, nombre, precio, editar, eliminar }) {
    const [esFavorito, setEsFavorito] = useState(false);

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    return (
        <CardContainer>
            
            <img src={imagen} alt={nombre} width="200" />
            <h3>{nombre}</h3>
            <p>Precio: {precio}</p>

            <div className="d-flex justify-content-center gap-2 mt-3">
                <button className="btn btn-outline-warning" onClick={() => setEsFavorito(!esFavorito)}>
                    {esFavorito ? <FaStar color="gold" /> : <FaRegStar />}
                </button>

                <Link to={`/producto/${id}`} className="btn btn-primary">
                    <FaEye /> Ver
                </Link>

                <button className="btn btn-secondary" onClick={editar}>
                    <FaEdit /> Editar
                </button>
                
                <button className="btn btn-danger" onClick={eliminar}>
                    <FaTrash /> Eliminar
                </button>
            
            </div>
        </CardContainer>
    );
}