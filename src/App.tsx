import { Link, Route, Routes } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import './App.css'

function HomePage() {
  return (
    <motion.main
      className="page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <h1>Fundação técnica</h1>

      <p>
        Ambiente de validação das bibliotecas compartilhadas
        da aplicação.
      </p>

      <Link to="/validacao" className="navigation-link">
        Acessar validação técnica
        <ArrowRight size={18} />
      </Link>
    </motion.main>
  )
}

function ValidationPage() {
  return (
    <motion.main
      className="page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <CheckCircle2 size={40} aria-hidden="true" />

      <h1>Validação técnica</h1>

      <p>
        React Router, Lucide React e Framer Motion
        integrados com sucesso.
      </p>

      <Link to="/" className="navigation-link">
        Voltar ao início
        <ArrowRight size={18} />
      </Link>
    </motion.main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/validacao" element={<ValidationPage />} />
    </Routes>
  )
}

export default App
