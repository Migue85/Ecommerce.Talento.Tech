import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout.jsx';
import { Inicio } from './Inicio.jsx';
import { DetalleProducto } from './DetalleProducto.jsx'; // 1. IMPORTAMOS LA NUEVA PÁGINA ACÁ
import { Productos } from './Productos.jsx';
import { Carrito } from './Carrito.jsx';
import './App.css';
import { CartProvider } from './CartContext.jsx';
import { Login } from './Login.jsx';
import { Perfil } from './Perfil.jsx';
import { ProtectedRoute } from './ProtectedRoute.jsx';
import { AuthProvider } from './AuthContext.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <AuthProvider>
    <CartProvider>
      <BrowserRouter>
        <Layout>

          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/producto/:id" element={<DetalleProducto />} />
            <Route path="/Productos" element={<Productos />} />
            <Route path="/Carrito" element={<Carrito />} />
            <Route path="/login" element={<Login />} />
            <Route path="/perfil" element={ <ProtectedRoute> <Perfil /> </ProtectedRoute>}/>
            </Routes>
        </Layout>
      </BrowserRouter>
    </CartProvider>
    </AuthProvider>
  );
}

export default App;