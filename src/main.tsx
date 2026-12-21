import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ToastProvider } from './components/ui'
import { OrdersProvider } from './data/store'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <OrdersProvider>
          <App />
        </OrdersProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
