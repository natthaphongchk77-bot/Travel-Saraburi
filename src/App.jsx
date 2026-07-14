import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Login from './components/Login.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Welcome from './components/Welcome.jsx'
import Places from './components/Places.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function AppInner() {
  const { user } = useAuth()
  if (!user) return <Login />
  return (
    <>
      <Navbar />
      <Hero />
      <Welcome />
      <Places />
      <Contact />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
