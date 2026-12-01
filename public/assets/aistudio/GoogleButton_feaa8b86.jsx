import { useEffect, useRef, useState } from 'react'
import { GOOGLE_CLIENT_ID, loadGoogle, signInWithCredential } from '../auth.js'

/* Renders Google's own "Sign in with Google" button. */
export default function GoogleButton({ onSignedIn }) {
  const ref = useRef(null)
  const cb = useRef(onSignedIn)
  const [error, setError] = useState('')
  useEffect(() => {
    cb.current = onSignedIn
  }, [onSignedIn])

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return
    let alive = true
    loadGoogle()
      .then((google) => {
        if (!alive || !ref.current) return
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (res) => {
            try {
              cb.current?.(signInWithCredential(res.credential))
            } catch {
              setError('Sign-in failed. Please try again.')
            }
          },
        })
        google.accounts.id.renderButton(ref.current, {
          theme: 'filled_blue',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: 280,
        })
      })
      .catch((e) => alive && setError(e.message))
    return () => {
      alive = false
    }
  }, [])

  if (!GOOGLE_CLIENT_ID) {
    return (
      <p className="gbtn-note">
        Google sign-in isn't set up yet. Add <code>VITE_GOOGLE_CLIENT_ID</code> to a <code>.env</code> file and
        restart the site.
      </p>
    )
  }
  return (
    <div className="gbtn">
      <div ref={ref} className="gbtn-slot" />
      {error && <p className="gbtn-err">{error}</p>}
    </div>
  )
}
