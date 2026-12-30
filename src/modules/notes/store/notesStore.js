import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { savePdfFile, deletePdfFile } from '../../../shared/utils/pdfStorage.js'

function getFileType(file) {
  const name = (file?.name || '').toLowerCase()
  if (name.endsWith('.pdf')) return 'pdf'
  if (name.endsWith('.docx')) return 'docx'
  if (name.endsWith('.pptx')) return 'pptx'
  return 'unknown'
}

export const useNotesStore = create(
  persist(
    function (set) {
      return {
        subjects: [
          { id: 's1', name: 'C Programming' },
          { id: 's2', name: 'Web Technology' },
          { id: 's3', name: 'Networking' },
        ],
        selectedSubjectId: 'all',
        notes: [],

        selectSubject: function (id) {
          set({ selectedSubjectId: id })
        },

        addSubject: function (name) {
          set(function (state) {
            const newSubject = { id: 'subj' + Date.now(), name }
            return { subjects: state.subjects.concat([newSubject]) }
          })
        },

        renameSubject: function (id, newName) {
          set(function (state) {
            return {
              subjects: state.subjects.map(function (s) {
                return s.id === id ? Object.assign({}, s, { name: newName }) : s
              }),
            }
          })
        },

        deleteSubject: function (id) {
          set(function (state) {
            const remainingSubjects = state.subjects.filter(function (s) { return s.id !== id })
            const remainingNotes = state.notes.filter(function (n) { return n.subjectId !== id })
            const newSelected = state.selectedSubjectId === id ? 'all' : state.selectedSubjectId
            return { subjects: remainingSubjects, notes: remainingNotes, selectedSubjectId: newSelected }
          })
        },

        addNote: function (subjectId, file) {
          const noteId = 'n' + Date.now() + Math.floor(Math.random() * 1000)
          savePdfFile(noteId, file)
          set(function (state) {
            const newNote = {
              id: noteId,
              subjectId,
              title: file.name,
              sizeBytes: file.size,
              uploadedAt: Date.now(),
              pinned: false,
              fileType: getFileType(file),
            }
            return { notes: state.notes.concat([newNote]) }
          })
        },

        renameNote: function (id, newTitle) {
          set(function (state) {
            return {
              notes: state.notes.map(function (n) {
                return n.id === id ? Object.assign({}, n, { title: newTitle }) : n
              }),
            }
          })
        },

        togglePin: function (id) {
          set(function (state) {
            return {
              notes: state.notes.map(function (n) {
                return n.id === id ? Object.assign({}, n, { pinned: !n.pinned }) : n
              }),
            }
          })
        },

        deleteNote: function (id) {
          deletePdfFile(id)
          set(function (state) {
            return { notes: state.notes.filter(function (n) { return n.id !== id }) }
          })
        },
      }
    },
    { name: 'ash-notes-storage-v3' }
  )
)
