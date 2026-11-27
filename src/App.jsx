import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/patients?user_id=1&clinic_id=1&page_no=0')
      .then(async response => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Unable to load patients')
        setPatients(Array.isArray(data.result) ? data.result : [])
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const value = field => field?.toString().trim() || '-'

  return (
    <main className="patient-page">
      <header className="page-header">
        <p>Patient Directory</p>
        <h1>Patients</h1>
      </header>

      {loading && <p className="status" role="status">Loading patients...</p>}
      {error && <p className="status error" role="alert">Error: {error}</p>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Reg. ID</th><th>Name</th><th>Gender</th>
                <th>Age</th><th>Mobile</th><th>Address</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>{value(patient.registration_id)}</td>
                  <td>{value(patient.patient_name)}</td>
                  <td>{value(patient.gender)}</td>
                  <td>{value(patient.age)}</td>
                  <td>{value(patient.mobile_no)}</td>
                  <td>{value(patient.address)}</td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr><td colSpan="6" className="empty">No patients found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}




