import { useScrollReveal } from '../hooks/useScrollReveal'
import './Reveal.css'

function Reveal({ children, className = '' }) {
  const [ref, isVisible] = useScrollReveal()

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'reveal-visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  )
}

export default Reveal