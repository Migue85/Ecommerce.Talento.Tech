import { Helmet } from 'react-helmet';
import { ItemListContainer } from './ItemListContainer.jsx';

export function Productos() {
    return (

        <>
            <Helmet>
                <title>Productos - Mi Tienda</title>
                <meta name="description" content="Explora nuestra amplia gama de productos en nuestra tienda en línea. Encuentra lo que necesitas y realiza tus compras de manera fácil y segura." />
                <meta name="keywords" content="productos, tienda en línea, compras, catálogo, ofertas" />
            </Helmet>
            <div>
                <h2 style={{ textAlign: 'center', margin: '20px 0' }}>Catálogo Completo</h2>
                <ItemListContainer />
            </div>
        </>

    );
}