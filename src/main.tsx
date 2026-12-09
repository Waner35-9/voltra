import React from 'react'
import ReactDOM from 'react-dom/client'
// @ts-ignore
import './pwa'
// @ts-ignore
import App from './App'
// @ts-ignore
import { MiseAJour, FondBarreEtat } from './MiseAJour'
// @ts-ignore
import { initAnalytics } from './analytics'

initAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <FondBarreEtat />
    <MiseAJour />
  </React.StrictMode>
)
