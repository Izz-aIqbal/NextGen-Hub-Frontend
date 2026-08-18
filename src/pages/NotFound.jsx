import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-[13px] uppercase tracking-[0.18em] text-primary font-medium">404</p>
      <h1 className="mt-3 text-[28px] font-semibold tracking-tight">This node isn't mapped yet.</h1>
      <p className="mt-2 text-[14px] text-on-surface-variant max-w-sm">
        The page you're looking for doesn't exist, or moved somewhere new.
      </p>
      <Link to="/" className="mt-7">
        <Button>Back to home</Button>
      </Link>
    </div>
  )
}
