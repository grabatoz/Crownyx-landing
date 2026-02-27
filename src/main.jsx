import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { i18nReady } from './i18n/config'
import './index.css'

i18nReady.then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
