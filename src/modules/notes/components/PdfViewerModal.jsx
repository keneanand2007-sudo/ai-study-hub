import { useEffect, useState } from 'react'
import { X, Download } from 'lucide-react'
import mammoth from 'mammoth'
import { getPdfFile } from '../../../shared/utils/pdfStorage.js'

function PdfViewerModal({ note, onClose }) {
  const [fileUrl, setFileUrl] = useState(null)
  const [docxHtml, setDocxHtml] = useState(null)
  const [loadError, setLoadError] = useState('')

  useEffect(function () {
    if (!note) return

    let objectUrl = null
    let isActive = true

    getPdfFile(note.id).then(function (file) {
      if (!file || !isActive) return

      if (note.fileType === 'docx') {
        file.arrayBuffer().then(function (arrayBuffer) {
          mammoth.convertToHtml({ arrayBuffer }).then(function (result) {
            if (isActive) setDocxHtml(result.value)
          }).catch(function () {
            if (isActive) setLoadError('Could not preview this Word document.')
          })
        })
        return
      }

      if (note.fileType === 'pptx') {
        if (isActive) setLoadError('PowerPoint files can only be downloaded from this view.')
        return
      }

      objectUrl = URL.createObjectURL(file)
      if (isActive) setFileUrl(objectUrl)
    }).catch(function () {
      if (isActive) setLoadError('File could not be found in storage.')
    })

    return function () {
      isActive = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [note])

  if (!note) return null

  function handleDownload() {
    getPdfFile(note.id).then(function (file) {
      if (!file) return
      const url = URL.createObjectURL(file)
      const a = document.createElement('a')
      a.href = url
      a.download = note.title
      a.click()
      URL.revokeObjectURL(url)
    })
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(5, 6, 10, 0.85)', backdropFilter: 'blur(6px)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'var(--space-6)',
      }}
    >
      <div
        onClick={function (e) { e.stopPropagation() }}
        style={{
          width: '100%', maxWidth: '900px', height: '90vh',
          background: 'var(--color-surface)', border: '1px solid var(--color-primary)',
          borderRadius: 'var(--radius-lg)', boxShadow: '0 0 30px var(--color-primary-glow)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
          <p style={{ color: 'var(--color-text-primary)', fontSize: '14px', margin: 0, fontFamily: 'var(--font-mono)' }}>
            {note.title}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <Download size={18} color="var(--color-text-secondary)" style={{ cursor: 'pointer' }} onClick={handleDownload} />
            <X size={20} color="var(--color-text-secondary)" style={{ cursor: 'pointer' }} onClick={onClose} />
          </div>
        </div>

        {loadError && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'var(--color-danger)', fontSize: '13px' }}>{loadError}</p>
          </div>
        )}

        {!loadError && note.fileType === 'pdf' && fileUrl && (
          <iframe src={fileUrl} title={note.title} style={{ flex: 1, border: 'none', width: '100%' }} />
        )}

        {!loadError && note.fileType === 'docx' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8)', background: '#ffffff' }}>
            {docxHtml ? (
              <div style={{ color: '#111', maxWidth: '700px', margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: docxHtml }} />
            ) : (
              <p style={{ color: '#666', textAlign: 'center' }}>Loading document preview...</p>
            )}
          </div>
        )}

        {!loadError && note.fileType === 'pptx' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-4)', padding: 'var(--space-8)' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', textAlign: 'center' }}>
              PowerPoint files can’t be previewed inside the browser.
              <br />
              Download it to open in PowerPoint on your device.
            </p>
            <button
              onClick={handleDownload}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3) var(--space-5)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-primary)', background: 'rgba(0,229,255,0.1)',
                color: 'var(--color-primary)', cursor: 'pointer', fontSize: '13px',
              }}
            >
              <Download size={16} />
              Download File
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default PdfViewerModal
