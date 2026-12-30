import { useState } from 'react'
import { useNotesStore } from '../store/notesStore.js'
import { FileText, FileType2, Presentation, Trash2, Pencil, Search, Star, Upload } from 'lucide-react'
import UploadButton from './UploadButton.jsx'
import PdfViewerModal from './PdfViewerModal.jsx'

const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.pptx']

function formatFileSize(bytes) {
  if (!bytes) return ''
  const kb = bytes / 1024
  if (kb < 1024) return Math.round(kb) + ' KB'
  return (kb / 1024).toFixed(1) + ' MB'
}

function formatDate(timestamp) {
  if (!timestamp) return ''
  const d = new Date(timestamp)
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
}

function getIconForType(fileType) {
  if (fileType === 'docx') return FileType2
  if (fileType === 'pptx') return Presentation
  return FileText
}

function NotesGrid() {
  const notes = useNotesStore(function (state) { return state.notes })
  const subjects = useNotesStore(function (state) { return state.subjects })
  const selectedSubjectId = useNotesStore(function (state) { return state.selectedSubjectId })
  const deleteNote = useNotesStore(function (state) { return state.deleteNote })
  const renameNote = useNotesStore(function (state) { return state.renameNote })
  const togglePin = useNotesStore(function (state) { return state.togglePin })
  const addNote = useNotesStore(function (state) { return state.addNote })

  const [activeNote, setActiveNote] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [isDraggingOver, setIsDraggingOver] = useState(false)

  const isAllView = selectedSubjectId === 'all'

  let filteredNotes = notes.filter(function (note) {
    const matchesSubject = isAllView || note.subjectId === selectedSubjectId
    const matchesSearch = note.title.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1
    return matchesSubject && matchesSearch
  })

  filteredNotes = filteredNotes.slice().sort(function (a, b) {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    if (sortBy === 'name') return a.title.localeCompare(b.title)
    if (sortBy === 'oldest') return a.uploadedAt - b.uploadedAt
    return b.uploadedAt - a.uploadedAt
  })

  function getSubjectName(subjectId) {
    const found = subjects.find(function (s) { return s.id === subjectId })
    return found ? found.name : 'Unknown'
  }

  function startEdit(note, e) {
    e.stopPropagation()
    setEditingId(note.id)
    setEditTitle(note.title)
  }

  function confirmEdit(id, e) {
    e.stopPropagation()
    if (editTitle.trim()) renameNote(id, editTitle.trim())
    setEditingId(null)
  }

  function isFileAllowed(file) {
    const name = file.name.toLowerCase()
    return ALLOWED_EXTENSIONS.some(function (ext) { return name.endsWith(ext) })
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDraggingOver(false)
    if (isAllView) {
      alert('Please select a specific subject before dropping a file.')
      return
    }

    const files = e.dataTransfer.files
    for (let i = 0; i < files.length; i += 1) {
      const file = files[i]
      if (isFileAllowed(file)) {
        addNote(selectedSubjectId, file)
      } else {
        alert('Skipped "' + file.name + '" — only PDF, DOCX, or PPTX files are supported.')
      }
    }
  }

  return (
    <div
      onDragOver={function (e) { e.preventDefault(); setIsDraggingOver(true) }}
      onDragLeave={function () { setIsDraggingOver(false) }}
      onDrop={handleDrop}
      style={{
        padding: 'var(--space-6)',
        minHeight: '400px',
        border: isDraggingOver ? '2px dashed var(--color-primary)' : '2px dashed transparent',
        borderRadius: 'var(--radius-lg)',
        transition: 'border var(--motion-fast) ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <h2 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontSize: '16px', margin: 0 }}>
          {isAllView ? 'ALL NOTES' : 'NOTES'}
        </h2>
        {!isAllView && <UploadButton />}
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: '1 1 220px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-2) var(--space-3)' }}>
          <Search size={14} color="var(--color-text-secondary)" />
          <input
            value={searchQuery}
            onChange={function (e) { setSearchQuery(e.target.value) }}
            placeholder="Search notes..."
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--color-text-primary)', fontSize: '13px' }}
          />
        </div>

        <select
          value={sortBy}
          onChange={function (e) { setSortBy(e.target.value) }}
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-primary)', fontSize: '12px', padding: 'var(--space-2) var(--space-3)', outline: 'none' }}
        >
          <option value="recent">Recently Added</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      {isDraggingOver && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-8)', color: 'var(--color-primary)' }}>
          <Upload size={32} />
          <p style={{ fontSize: '14px' }}>Drop PDF, Word, or PowerPoint file to upload</p>
        </div>
      )}

      {!isDraggingOver && filteredNotes.length === 0 && (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', textAlign: 'center', marginTop: 'var(--space-8)' }}>
          {notes.length === 0 ? 'No notes yet. Upload your first file.' : 'No notes match your search.'}
        </p>
      )}

      {!isDraggingOver && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 'var(--space-4)' }}>
          {filteredNotes.map(function (note) {
            const isEditing = editingId === note.id
            const IconComponent = getIconForType(note.fileType)
            return (
              <div
                key={note.id}
                style={{
                  position: 'relative', background: 'rgba(13, 15, 24, 0.7)',
                  border: note.pinned ? '1px solid var(--color-warning)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', cursor: isEditing ? 'default' : 'pointer',
                  textAlign: 'center', transition: 'all var(--motion-fast) ease',
                }}
                onClick={function () { if (!isEditing) setActiveNote(note) }}
                onMouseEnter={function (e) {
                  if (!isEditing) {
                    e.currentTarget.style.borderColor = 'var(--color-primary)'
                    e.currentTarget.style.boxShadow = '0 0 12px var(--color-primary-glow)'
                  }
                }}
                onMouseLeave={function (e) {
                  e.currentTarget.style.borderColor = note.pinned ? 'var(--color-warning)' : 'var(--color-border)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 'var(--space-2)' }}>
                  <Star
                    size={13}
                    color={note.pinned ? 'var(--color-warning)' : 'var(--color-text-secondary)'}
                    fill={note.pinned ? 'var(--color-warning)' : 'none'}
                    onClick={function (e) { e.stopPropagation(); togglePin(note.id) }}
                  />
                  <Pencil size={13} color="var(--color-text-secondary)" onClick={function (e) { startEdit(note, e) }} />
                  <Trash2 size={13} color="var(--color-text-secondary)" onClick={function (e) { e.stopPropagation(); deleteNote(note.id) }} />
                </div>

                <IconComponent size={32} color="var(--color-primary)" style={{ marginBottom: 'var(--space-3)' }} />

                {isEditing ? (
                  <input
                    value={editTitle}
                    onChange={function (e) { setEditTitle(e.target.value) }}
                    onKeyDown={function (e) { if (e.key === 'Enter') confirmEdit(note.id, e) }}
                    onClick={function (e) { e.stopPropagation() }}
                    onBlur={function (e) { confirmEdit(note.id, e) }}
                    autoFocus
                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-primary)', fontSize: '12px', padding: 'var(--space-1)', outline: 'none', textAlign: 'center' }}
                  />
                ) : (
                  <p style={{ color: 'var(--color-text-primary)', fontSize: '13px', margin: 0, wordBreak: 'break-word' }}>
                    {note.title}
                  </p>
                )}

                {isAllView && (
                  <p style={{ color: 'var(--color-primary)', fontSize: '10px', marginTop: 'var(--space-1)', marginBottom: 0 }}>
                    {getSubjectName(note.subjectId)}
                  </p>
                )}

                <p style={{ color: 'var(--color-text-secondary)', fontSize: '11px', marginTop: 'var(--space-2)', marginBottom: 0 }}>
                  {formatFileSize(note.sizeBytes)} · {formatDate(note.uploadedAt)}
                </p>
              </div>
            )
          })}
        </div>
      )}

      <PdfViewerModal note={activeNote} onClose={function () { setActiveNote(null) }} />
    </div>
  )
}

export default NotesGrid
