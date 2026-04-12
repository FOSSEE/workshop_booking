import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'

import App from './App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* HelmetProvider enables per-page <title> and <meta> via SEOHead */}
    <HelmetProvider>
      {/* BrowserRouter enables client-side routing */}
      <BrowserRouter>
        <App />
        {/* Global toast notifications (top-center, mobile-friendly) */}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: 'DM Sans, system-ui, sans-serif',
              fontSize: '0.9375rem',
              borderRadius: '0.75rem',
              padding: '12px 16px',
              boxShadow: '0 8px 24px rgba(26,58,92,0.12)',
            },
            success: {
              iconTheme: { primary: '#10B981', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#fff' },
            },
          }}
        />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)