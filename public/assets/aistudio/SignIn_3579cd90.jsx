import { useState } from 'react'
import { GOOGLE_CLIENT_ID, isGmail, signInWithEmail } from '../auth.js'
import GoogleButton from './GoogleButton.jsx'
import Icon from './Icon.jsx'

/* Sign-in panel used by the popup and the analyser page.
   With a Google Client ID configured it shows Google's button; otherwise the
   visitor enters their name and Gmail address. */
export default function SignIn({ onSignedIn }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  if (GOOGLE_CLIENT_ID) return <GoogleButton onSignedIn={onSignedIn} />

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please enter your name.')
    if (!isGmail(email)) return setError('Please enter a valid Gmail address, e.g. yourname@gmail.com')
    setError('')
    onSignedIn?.(signInWithEmail(email, name))
  }

  return (
    <form className="si" onSubmit={submit} noValidate>
      <label className="si-field">
        <span>Your name</span>
        <div className="si-input">
          <Icon name="user" size={18} />
          <input
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </label>
      <label className="si-field">
        <span>Gmail address</span>
        <div className="si-input">
          <Icon name="mail" size={18} />
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="yourname@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </label>
      {error && (
        <p className="si-err" role="alert">
          <Icon name="alert" size={15} /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary si-btn">
        Open the analyser <Icon name="arrow" size={18} />
      </button>
    </form>
  )
}
