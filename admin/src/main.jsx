import { BrowserRouter} from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AdminErrorBoundary from './components/AdminErrorBoundary'
import AdminToastProvider from './providers/AdminToastProvider'

createRoot(document.getElementById('root')).render(
  <AdminErrorBoundary>
    <BrowserRouter>
      <AdminToastProvider>
        <App />
      </AdminToastProvider>
    </BrowserRouter>
  </AdminErrorBoundary>,
)
