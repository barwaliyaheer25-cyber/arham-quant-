import { useEffect, useState } from 'react'

/* Google sign-in (Google Identity Services), done entirely in the browser.
   Set VITE_GOOGLE_CLIENT_ID in a .env file (see .env.example).
   Note: this is a front-end gate only. Anyone who knows the file URL
   (/pms-analyser.html) can still open it; real protection needs a server. */

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

const KEY = 'ir-google-user'
const EVENT = 'ir-auth-change'

let gisPromise = null
export function loadGoogle() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google)
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.async = true
      s.onload = () => resolve(window.google)
      s.onerror = () => {
        gisPromise = null
        reject(new Error('Could not load Google sign-in. Check your connection and try again.'))
      }
      document.head.appendChild(s)
    })
  }
  return gisPromise
}

function decodeJwt(token) {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(
    atob(part)
      .split('')
      .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join(''),
  )
  return JSON.parse(json)
}

export function getUser() {
  try {
    const u = JSON.parse(localStorage.getItem(KEY) || 'null')
    // Keep the session for 7 days after sign-in.
    if (u && u.until > Date.now()) return u
  } catch {
    /* ignore bad storage */
  }
  return null
}

export function signInWithCredential(credential) {
  const p = decodeJwt(credential)
  const user = {
    name: p.name || p.email,
    email: p.email,
    picture: p.picture || '',
    until: Date.now() + 7 * 24 * 3600 * 1000,
  }
  localStorage.setItem(KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(EVENT))
  return user
}

export const isGmail = (email) => /^[a-z0-9](?:[a-z0-9._+-]*[a-z0-9])?@(gmail|googlemail)\.com$/i.test(email.trim())

/* Fallback when no Google Client ID is set: the visitor types their Gmail address.
   The address is not verified with Google in this mode. */
export function signInWithEmail(email, name) {
  const e = email.trim().toLowerCase()
  const user = {
    name: name.trim() || e.split('@')[0],
    email: e,
    picture: '',
    until: Date.now() + 7 * 24 * 3600 * 1000,
  }
  localStorage.setItem(KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(EVENT))
  return user
}

export function signOut() {
  localStorage.removeItem(KEY)
  window.google?.accounts?.id?.disableAutoSelect()
  window.dispatchEvent(new Event(EVENT))
}

export function useUser() {
  const [user, setUser] = useState(getUser)
  useEffect(() => {
    const sync = () => setUser(getUser())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return user
}
