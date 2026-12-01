import { useEffect, useState } from 'react'
import { useUser } from '../auth.js'
import SignIn from './SignIn.jsx'
import Icon from './Icon.jsx'

const goAnalyser = () => {
  window.location.hash = '#/analyser'
}

/* Floating "Get your portfolio rating" button. Signed-in visitors go straight to
   the PMS analyser; everyone else sees a Google sign-in dialog first. */
export default function PortfolioCta() {
  const user = useUser()
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)

  // Slide in after the hero has had a moment on screen.
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        className={`pcta ${shown ? 'is-shown' : ''}`}
        onClick={() => (user ? goAnalyser() : setOpen(true))}
        aria-haspopup="dialog"
      >
        <span className="pcta-icon">
          <Icon name="chart" size={18} />
        </span>
        <span className="pcta-text">
          <b>Get your portfolio rating</b>
          <small>Free PMS fund analyser</small>
        </span>
        <Icon name="arrow" size={16} className="pcta-arrow" />
      </button>

      {open && (
        <div className="lm" role="dialog" aria-modal="true" aria-labelledby="lm-title" onClick={() => setOpen(false)}>
          <div className="lm-box" onClick={(e) => e.stopPropagation()}>
            <button className="lm-x" onClick={() => setOpen(false)} aria-label="Close">
              <Icon name="x" size={18} />
            </button>
            <div className="lm-top">
              <span className="lm-badge">
                <Icon name="chart" size={22} />
              </span>
              <h3 id="lm-title">Get your portfolio rating</h3>
              <p>Compare PMS schemes and AMCs side by side, free.</p>
              <ul className="lm-stats">
                <li><b>1,100+</b><span>PMS schemes</span></li>
                <li><b>5</b><span>side by side</span></li>
                <li><b>Excel</b><span>report download</span></li>
              </ul>
            </div>
            <div className="lm-body">
              <p className="lm-step">Sign in with your Gmail to continue</p>
              <SignIn
                onSignedIn={() => {
                  setOpen(false)
                  goAnalyser()
                }}
              />
              <small className="lm-fine">
                <Icon name="shield" size={13} /> We only use your name and email to give you access. No spam.
              </small>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
