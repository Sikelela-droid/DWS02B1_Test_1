import { useState } from 'react'
import Search from './components/Search'
import ProductDetail from "./components/ProductDetail";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (

      <Router>
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </Router>
  )
}

export default App
