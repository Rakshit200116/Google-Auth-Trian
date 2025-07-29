import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClients'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'

function App() {

  const [session, setSession] = useState(null)

  const SignOut = async () => {
    await supabase.auth.signOut()
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  console.log(session?.user?.email);
  if (!session) {
    return (<Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />)
  }
  else {
    return (<div>Welcome {session.user.email}
      <button onClick={SignOut}>Sign Out</button>
    </div>)
  }
}

export default App
