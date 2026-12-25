import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { WalletPage } from './pages/Wallet'
import { About } from './pages/About'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './hooks/useAuth'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Marquee />
            </>
          } />
          <Route path="/a-propos" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/wallet" element={
            <ProtectedRoute>
              <WalletPage />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--surface-2)',
            border: '1px solid var(--line-strong)',
            color: 'var(--ink)',
            fontFamily: 'var(--font-body)',
            borderRadius: '14px',
          },
        }}
      />
      </AuthProvider>
    </BrowserRouter>
  )
}
