import { useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

// Define the type for table data (assuming it's an array of objects)
type TableData = Record<string, unknown>[]

// Component to render the data table
const DataTable: React.FC<{ data: TableData }> = ({ data }) => {
  if (data.length === 0) return null

  // Get column headers from the first row's keys
  const headers = Object.keys(data[0])

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {headers.map((header) => (
              <td key={header} style={{ border: '1px solid #ddd', padding: '8px' }}>
                {String(row[header])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function App() {
  // State for the counter (kept from template, but can be removed if not needed)
  const [count, setCount] = useState(0)
  // State for Supabase connection status message
  const [supabaseStatus, setSupabaseStatus] = useState('')
  // State for storing fetched table data
  const [tableData, setTableData] = useState<TableData>([])

  // Function to test Supabase connection by fetching data from 'test1' table
  const testSupabase = async () => {
    try {
      // Fetch up to 5 rows from the 'test1' table
      const { data, error } = await supabase.from('test1').select('*').limit(5)

      if (error) {
        // If there's an error, set status and clear data
        setSupabaseStatus('Error: ' + error.message)
        setTableData([])
      } else {
        // If successful, set status with row count and update data
        setSupabaseStatus('Supabase connected! Retrieved ' + (data?.length || 0) + ' rows.')
        setTableData(data || [])
      }
    } catch (err) {
      // Handle any unexpected errors
      setSupabaseStatus('Connection error: ' + (err instanceof Error ? err.message : String(err)))
      setTableData([])
    }
  }

  return (
    <div>
      <h1>Agderbanken - Supabase Test</h1>
      <div className="card">
        {/* Button to increment counter (from template) */}
        <button onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button>
        {/* Button to test Supabase connection */}
        <button onClick={testSupabase} style={{ marginLeft: '10px' }}>
          Test Supabase
        </button>
        {/* Display the status message */}
        <p>{supabaseStatus}</p>
        {/* Render the data table if there's data */}
        <DataTable data={tableData} />
      </div>
    </div>
  )
}

export default App
