import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import AuthShell from '../components/AuthShell'
import Field from '../components/Field'
import Button from '../components/Button'

export default function Signup() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/app/dashboard'), 500)
  }

  return (
    <AuthShell
      eyebrow="Get started — it's free"
      title="Create your account"
      subtitle="Explorer is free forever. Upgrade to Pro whenever you're ready."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:text-secondary">
            Log in
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Field id="name" label="Full name" placeholder="Sarah Lee" required />
        <Field id="email" label="University email" type="email" placeholder="you@university.edu" required />
        <Field id="password" label="Password" type="password" placeholder="At least 8 characters" required minLength={8} />
        <Button type="submit" size="lg" className="w-full mt-1" disabled={loading}>
          {loading ? 'Creating account…' : 'Create free account'}
        </Button>
        <p className="text-[11.5px] text-outline text-center leading-4">
          By continuing you agree to NextGen Hub's Terms and Privacy Policy.
        </p>
      </form>
    </AuthShell>
  )
}
