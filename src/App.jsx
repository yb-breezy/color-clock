import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="clock-card">
      <p className="clock-text">{format(now, 'EEEE, MMMM do yyyy — HH:mm:ss')}</p>
    </div>
  )
}

export default App