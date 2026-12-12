import './LoadError.css'

// Shown when the products request fails, with a button to try again.
function LoadError({ message, onRetry }) {
  return (
    <div className="load-error glass" role="alert">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="7" x2="12" y2="13" />
        <circle cx="12" cy="17" r="0.6" fill="currentColor" />
      </svg>
      <h3>Couldn't load products</h3>
      <p>{message || 'Please check your connection and try again.'}</p>
      <button className="btn btn-primary" onClick={onRetry}>
        Try Again
      </button>
    </div>
  )
}

export default LoadError
