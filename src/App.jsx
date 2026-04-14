import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Pokemon from './Pokemon'
// Instalación de adminlte y jquery
// npm install admin-lte bootstrap @fortawesome/fontawesome-free jquery
// IMportar estilos de adminlte
import 'bootstrap/dist/css/bootstrap.min.css';
import 'admin-lte/dist/css/adminlte.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
// Importar javascript
import 'jquery';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'admin-lte/dist/js/adminlte.min.js';

function App() {
  const [count, setCount] = useState(100)

  return (
    <>
      <Pokemon />
    </>
  )
}

export default App