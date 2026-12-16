import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

function ValidationPage() {
  return (
    <motion.main
      className="page flex min-h-screen flex-col items-center justify-center gap-4 p-6"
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

      <Link to="/" className="navigation-link inline-flex items-center gap-2">
        Voltar ao início
        <ArrowRight size={18} />
      </Link>
    </motion.main>
  )
}

export default ValidationPage
