import { useContext } from 'react';
import { CartContext } from '../CartContext';

/**
 * Safe version of useCart that returns null if used outside provider
 * instead of throwing an error. Useful for components that might render
 * before providers are initialized.
 */
export function useCartSafe() {
  try {
    const context = useContext(CartContext);
    return context || null;
  } catch (error) {
    console.warn('useCartSafe: Cart context not available');
    return null;
  }
}
