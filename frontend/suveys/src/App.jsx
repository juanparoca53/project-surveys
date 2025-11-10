import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter ,Routes, Route } from 'react-router-dom';
import Header from './components/project-surveys-header-main.jsx'
import Dashboard from './components/dashboard.jsx'
import Demo from './components/demo.jsx'
import Create from './components/Create';


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <div className="app container">
        <Header />
        <Routes>
          <Route path='/' index  element={<Dashboard/>} />
          <Route path='/demo' index  element={<Demo/>} />
          <Route path='/new/:id'  element={<Create/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
