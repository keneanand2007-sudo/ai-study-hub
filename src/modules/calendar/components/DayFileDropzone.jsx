import { useRef, useState } from 'react'
import * as XLSX from 'xlsx'
import { useCalendarStore } from '../store/calendarStore.js'
import Button from '../../../shared/components/Button.jsx'

function DayFileDropzone({ dateKey }) {
  const importTasksFromFile = useCalendarStore(function (state) { return state.importTasksFromFile })
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  function parseTextContent(text) {
    return text
      .split(/\r?\n/)
      .map(function (line) { return line.trim() })
      .filter(function (line) { return line.length > 0 })
  }

  function handleFile(file) {
    if (!file || !dateKey) return

    setError('')
    setStatus('Importing...')

    var name = file.name.toLowerCase()
    var isExcel = name.endsWith('.xlsx') || name.endsWith('.xls')
    var isCsv = name.endsWith('.csv')
    var isText = name.endsWith('.txt')

    if (!isExcel && !isCsv && !isText) {
      setError('Please upload a .txt, .csv, .xlsx, or .xls file.')
      setStatus('')
      return
    }

    if (isExcel) {
      var reader = new FileReader()
      reader.onload = function (event) {
        try {
          var workbook = XLSX.read(event.target.result, { type: 'array' })
          var firstSheet = workbook.Sheets[workbook.SheetNames[0]]
          var rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: '' })
          var values = rows
            .flatMap(function (row) {
              return Array.isArray(row) ? row : [row]
            })
            .map(function (value) { return String(value).trim() })
            .filter(function (value) { return value.length > 0 })

          importTasksFromFile(dateKey, values)
          setStatus('Imported ' + values.length + ' task(s).')
        } catch (err) {
          setError('Could not read the Excel file.')
          setStatus('')
        }
      }
      reader.readAsArrayBuffer(file)
      return
    }

    var textReader = new FileReader()
    textReader.onload = function (event) {
      try {
        var tasks = parseTextContent(event.target.result)
        importTasksFromFile(dateKey, tasks)
        setStatus('Imported ' + tasks.length + ' task(s).')
      } catch (err) {
        setError('Could not read the file.')
        setStatus('')
      }
    }
    textReader.readAsText(file)
  }

  return (
    <div
      onDragOver={function (event) {
        event.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={function () {
        setIsDragging(false)
      }}
      onDrop={function (event) {
        event.preventDefault()
        setIsDragging(false)
        handleFile(event.dataTransfer.files[0])
      }}
      style={{
        border: isDragging ? '1px dashed var(--color-primary)' : '1px dashed var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-3)',
        marginBottom: 'var(--space-5)',
        background: 'rgba(255,255,255,0.02)',
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.csv,.xlsx,.xls"
        onChange={function (event) {
          handleFile(event.target.files[0])
          event.target.value = ''
        }}
        style={{ display: 'none' }}
      />
      <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
        Drop a timetable file here or import it manually.
      </p>
      <Button variant="ghost" onClick={function () { fileInputRef.current.click() }}>
        Import timetable
      </Button>
      {status && (
        <p style={{ fontSize: '12px', color: 'var(--color-success)', marginTop: 'var(--space-2)' }}>{status}</p>
      )}
      {error && (
        <p style={{ fontSize: '12px', color: 'var(--color-danger)', marginTop: 'var(--space-2)' }}>{error}</p>
      )}
    </div>
  )
}

export default DayFileDropzone
