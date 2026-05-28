import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from '../lib/AuthContext';
import { CurrencyProvider } from '../lib/CurrencyContext';
import { ModalProvider } from '../lib/ModalContext';
import { CartProvider } from '../lib/CartContext';

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <CartProvider>
          <ModalProvider>
            <RouterProvider router={router} />
          </ModalProvider>
        </CartProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}