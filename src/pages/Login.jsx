import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import AuthShell from '../components/AuthShell'
import Field from '../components/Field'
import Button from '../components/Button'

export default function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/app/dashboard'), 500)
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Log in to NextGen Hub"
      subtitle="Pick up your career journey right where you left off."
      footer={
        <>
          New here?{' '}
          <Link to="/signup" className="text-primary font-medium hover:text-secondary">
            Create an account
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Field id="email" label="University email" type="email" placeholder="you@university.edu" required />
        <Field id="password" label="Password" type="password" placeholder="••••••••" required />
        <div className="flex justify-end -mt-1">
          <Link to="/login" className="text-[12.5px] text-primary hover:text-secondary">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="lg" className="w-full mt-1" disabled={loading}>
          {loading ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </AuthShell>
  )
}
