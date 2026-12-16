import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Header from '../features/landing/components/Header'

function HomePage() {
  return (
    <>
      <Header />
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
    </>
  )
}

export default HomePage
