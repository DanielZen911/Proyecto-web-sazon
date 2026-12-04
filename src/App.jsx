import { AuthProvider } from '@/core/context/AuthContext'
import AppRouter from '@/core/router/AppRouter'
import { SearchProvider } from '@/core/context/SearchProvider'

function App() {
  return (
    <AuthProvider>
      <SearchProvider>

      <AppRouter />

      </SearchProvider>
    </AuthProvider>
  )
}

export default App
