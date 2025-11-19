import { useState } from 'react'
import Entry from './template/pages/App'
import { Routes, Route } from "react-router-dom";
import Page1 from './template/pages/page1';
import Page2 from './template/pages/page2';
import Page3 from './template/pages/page3';
import VelocityNavbar from './template/components/Navbar';
import Footer from './template/components/Footer';
import Page4 from './template/pages/page4';
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <VelocityNavbar />
      
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/page1" element={<Page1 />} />
      <Route path="/page2" element={<Page2 />} />
      <Route path="/page3" element={<Page3 />} />
      <Route path="/page4" element={<Page4 />} />

    </Routes>

      <Footer />
    </div>
  )
}

export default App