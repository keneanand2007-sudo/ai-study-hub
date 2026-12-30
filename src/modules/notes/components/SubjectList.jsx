import { useState } from 'react'
import { Folder, Plus, Pencil, Trash2, Check, X, LayoutGrid } from 'lucide-react'
import { useNotesStore } from '../store/notesStore.js'

function SubjectList() {
  const subjects = useNotesStore(function (state) { return state.subjects })
  const selectedSubjectId = useNotesStore(function (state) { return state.selectedSubjectId })
  const selectSubject = useNotesStore(function (state) { return state.selectSubject })
  const addSubject = useNotesStore(function (state) { return state.addSubject })
  const renameSubject = useNotesStore(function (state) { return state.renameSubject })
  const deleteSubject = useNotesStore(function (state) { return state.deleteSubject })

  const [showAddForm, setShowAddForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  function handleAdd() {
    if (!newName.trim()) return
    addSubject(newName.trim())
    setNewName('')
    setShowAddForm(false)
  }

  function startEdit(subject, e) {
    e.stopPropagation()
    setEditingId(subject.id)
    setEditName(subject.name)
  }

  function confirmEdit(id, e) {
    e.stopPropagation()
    if (editName.trim()) renameSubject(id, editName.trim())
    setEditingId(null)
  }

  function handleDelete(id, e) {
    e.stopPropagation()
    if (window.confirm('Delete this subject and all its notes?')) {
      deleteSubject(id)
    }
  }

  return (
    <div style={{ width: '220px', borderRight: '1px solid var(--color-border)', padding: 'var(--space-5)', flexShrink: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', margin: 0 }}>
          Subjects
        </h3>
        <Plus size={16} color="var(--color-primary)" style={{ cursor: 'pointer' }} onClick={function () { setShowAddForm(!showAddForm) }} />
      </div>

      {showAddForm && (
        <div style={{ display: 'flex', gap: 'var(--space-1)', marginBottom: 'var(--space-3)' }}>
          <input
            value={newName}
            onChange={function (e) { setNewName(e.target.value) }}
            onKeyDown={function (e) { if (e.key === 'Enter') handleAdd() }}
            placeholder="Subject name"
            autoFocus
            style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-primary)', fontSize: '12px', padding: 'var(--space-2)', outline: 'none' }}
          />
          <Check size={16} color="var(--color-success)" style={{ cursor: 'pointer' }} onClick={handleAdd} />
        </div>
      )}

      <div
        onClick={function () { selectSubject('all') }}
        style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', marginBottom: 'var(--space-1)',
          color: selectedSubjectId === 'all' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          background: selectedSubjectId === 'all' ? 'rgba(0, 229, 255, 0.08)' : 'transparent',
          border: selectedSubjectId === 'all' ? '1px solid var(--color-border-glow)' : '1px solid transparent',
          fontSize: '14px',
        }}
      >
        <LayoutGrid size={16} />
        All Notes
      </div>

      <div style={{ height: '1px', background: 'var(--color-border)', margin: 'var(--space-3) 0' }} />

      {subjects.map(function (subject) {
        var active = subject.id === selectedSubjectId
        var isEditing = editingId === subject.id

        if (isEditing) {
          return (
            <div key={subject.id} style={{ display: 'flex', gap: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>
              <input
                value={editName}
                onChange={function (e) { setEditName(e.target.value) }}
                onKeyDown={function (e) { if (e.key === 'Enter') confirmEdit(subject.id, e) }}
                autoFocus
                style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-primary)', fontSize: '12px', padding: 'var(--space-2)', outline: 'none' }}
              />
              <Check size={16} color="var(--color-success)" style={{ cursor: 'pointer' }} onClick={function (e) { confirmEdit(subject.id, e) }} />
              <X size={16} color="var(--color-danger)" style={{ cursor: 'pointer' }} onClick={function (e) { e.stopPropagation(); setEditingId(null) }} />
            </div>
          )
        }

        return (
          <div
            key={subject.id}
            onClick={function () { selectSubject(subject.id) }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)',
              padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', cursor: 'pointer', marginBottom: 'var(--space-1)',
              color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              background: active ? 'rgba(0, 229, 255, 0.08)' : 'transparent',
              border: active ? '1px solid var(--color-border-glow)' : '1px solid transparent',
              fontSize: '14px', transition: 'all var(--motion-fast) ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', overflow: 'hidden' }}>
              <Folder size={16} style={{ flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subject.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0 }}>
              <Pencil size={12} onClick={function (e) { startEdit(subject, e) }} />
              <Trash2 size={12} onClick={function (e) { handleDelete(subject.id, e) }} />
            </div>
          </div>
        )
      })}

      {subjects.length === 0 && (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>No subjects yet.</p>
      )}
    </div>
  )
}

export default SubjectList
