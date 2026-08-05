import './App.css'
import Navbar from './components/layouts/navbar'
import Footer from './components/layouts/footer'
import Home from './pages/Home'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}
