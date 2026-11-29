import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase'
import Logo from '../components/Logo'
import { redirectAfterLogin } from '../authRedirect'

export default function AuthCallback() {
  const [message, setMessage] = useState('Confirming your email...')
  const [confirmed, setConfirmed] = useState(false)
  const [redirecting, setRedirecting] = useState(false)

  useEffect(() => {
    let active = true

    async function verifySession() {
      try {
        const params = new URLSearchParams(window.location.search)
        const code = params.get('code')
        const authError = params.get('error_description')

        if (authError) throw new Error(authError)

        if (code) {
          const { error } =
            await supabase.auth.exchangeCodeForSession(code)
          if (error) throw error
        }

        const {
          data: { session },
          error,
        } = await supabase.auth.getSession()

        if (error) throw error
        if (!session) {
          throw new Error('Confirmation could not be completed. Please try again.')
        }

        if (active) {
          setConfirmed(true)
          setMessage('Your email has been confirmed successfully!')
        }
      } catch (error) {
        console.error('Auth callback error:', error)
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : 'Something went wrong during confirmation.',
          )
        }
      }
    }

    verifySession()

    return () => {
      active = false
    }
  }, [])

  async function handleContinue() {
    setRedirecting(true)
    await redirectAfterLogin()
  }

  return (
    <main className="signup-page">
      <div className="signup-glow signup-glow-one" />
      <div className="signup-glow signup-glow-two" />

      <div className="signup-brand">
        <Logo />
      </div>

      <section className="signup-layout">
        <div className="signup-card">
          <div className="card-topline">
            <span>SPENDWISE</span>
          </div>

          {confirmed ? (
            <>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: '#FFF0E5',
                  color: '#F97316',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  margin: '0 auto 20px',
                }}
              >
                ✓
              </div>

              <h2>Email confirmed successfully!</h2>

              <p className="card-subtitle">
                Your SpendWise account is ready. You can now access the app and
                start managing your finances.
              </p>

              <button
                type="button"
                onClick={handleContinue}
                disabled={redirecting}
              >
                {redirecting ? 'Opening SpendWise…' : 'Go to SpendWise →'}
              </button>
            </>
          ) : (
            <>
              <h2>Confirming your email</h2>
              <p className="card-subtitle">{message}</p>

              {message !== 'Confirming your email...' && (
                <p className="login-prompt">
                  <Link to="/login">Go to login</Link>
                </p>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  )
}