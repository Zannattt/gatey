import { BrowserRouter } from 'react-router-dom'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ItemsPage from './pages/ItemsPage.jsx'
import ItemDetail from './pages/ItemDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import AboutPage from './pages/AboutPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/gates" element={<ItemsPage />} />
        <Route path="/gates/:gateId" element={<ItemDetail />} />
        <Route path="/items/:gateId" element={<ItemDetail />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
