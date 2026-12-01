import { signOut, useUser } from '../auth.js'
import SignIn from './SignIn.jsx'
import Icon from './Icon.jsx'

/* #/analyser — the PMS Fund Comparison Analyser, shown only after Google sign-in. */
export default function Analyser() {
  const user = useUser()

  if (!user) {
    return (
      <section className="an-gate">
        <div className="lm-box an-gate-box">
          <div className="lm-top">
            <span className="lm-badge">
              <Icon name="chart" size={22} />
            </span>
            <h1>Get your portfolio rating</h1>
            <p>Sign in with your Gmail to open the PMS Fund Comparison Analyser.</p>
          </div>
          <div className="lm-body">
            <SignIn />
            <a href="#home" className="an-home">
              ← Back to home
            </a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="an">
      <div className="an-bar">
        <div className="container an-bar-inner">
          <a href="#home" className="an-back">
            ← Home
          </a>
          <strong>PMS Fund Comparison Analyser</strong>
          <div className="an-user">
            {user.picture ? (
              <img src={user.picture} alt="" width={28} height={28} referrerPolicy="no-referrer" />
            ) : (
              <Icon name="user" size={18} />
            )}
            <span>{user.email}</span>
            <button className="an-out" onClick={signOut}>
              Sign out
            </button>
          </div>
        </div>
      </div>
      <iframe className="an-frame" src="/pms-analyser.html" title="PMS Fund Comparison Analyser" />
    </section>
  )
}
