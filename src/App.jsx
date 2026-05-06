import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './App.css'

function App() {
  const [empresas, setEmpresas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    cargarEmpresas()
  }, [])

  const cargarEmpresas = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('empresas')
        .select('*')
      
      if (error) throw error
      
      console.log('Datos cargados:', data)
      setEmpresas(data)
    } catch (err) {
      console.error('Error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#5A1625' }}>PODER RH - Prueba de conexión</h1>
      
      {loading && <p>Cargando datos...</p>}
      
      {error && (
        <p style={{ color: 'red' }}>
          Error: {error}
        </p>
      )}
      
      {!loading && !error && (
        <div>
          <h2>Empresas registradas:</h2>
          {empresas.length === 0 ? (
            <p>No hay empresas aún</p>
          ) : (
            <ul>
              {empresas.map(empresa => (
                <li key={empresa.id}>
                  <strong>{empresa.nombre}</strong> - {empresa.email_contacto}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

export default App