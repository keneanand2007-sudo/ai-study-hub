export function getLocalStorageStats() {
  var totalBytes = 0
  var keys = []
  for (var i = 0; i < localStorage.length; i++) {
    var key = localStorage.key(i)
    var value = localStorage.getItem(key)
    totalBytes += (key.length + (value ? value.length : 0)) * 2
    keys.push(key)
  }
  return { totalBytes: totalBytes, keyCount: keys.length }
}

export function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}
