import { useRef } from 'react'
import { Upload } from 'lucide-react'
import { useNotesStore } from '../store/notesStore.js'
import Button from '../../../shared/components/Button.jsx'

const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.pptx']

function UploadButton() {
  const fileInputRef = useRef(null)
  const selectedSubjectId = useNotesStore(function (state) { return state.selectedSubjectId })
  const addNote = useNotesStore(function (state) { return state.addNote })

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return

    const name = file.name.toLowerCase()
    const isAllowed = ALLOWED_EXTENSIONS.some(function (ext) { return name.endsWith(ext) })

    if (!isAllowed) {
      alert('Only PDF (.pdf), Word (.docx), or PowerPoint (.pptx) files are supported.')
      return
    }

    addNote(selectedSubjectId, file)
    e.target.value = ''
  }

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.pptx"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <Button variant="primary" onClick={function () { fileInputRef.current.click() }}>
        <Upload size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
        Upload File
      </Button>
    </div>
  )
}

export default UploadButton
