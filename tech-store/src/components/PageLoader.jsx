import './PageLoader.css'

function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <span className="page-loader-spinner" aria-hidden="true"></span>
      <span className="visually-hidden">Loading page…</span>
    </div>
  )
}

export default PageLoader
