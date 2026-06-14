import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import './i18n'
import { router } from './router'
import { CartProvider } from './context/CartContext'
import { FavouritesProvider } from './context/FavouritesContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FavouritesProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </FavouritesProvider>
  </StrictMode>,
)
