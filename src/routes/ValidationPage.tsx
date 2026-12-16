import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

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

export default ValidationPage
