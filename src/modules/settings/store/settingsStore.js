import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export var ACCENT_COLORS = [
  { id: 'cyan', label: 'Cyan', value: '#00e5ff' },
  { id: 'purple', label: 'Purple', value: '#a855f7' },
  { id: 'green', label: 'Green', value: '#00ff9d' },
  { id: 'amber', label: 'Amber', value: '#ffb800' },
  { id: 'red', label: 'Red', value: '#ff3b5c' },
]

export const useSettingsStore = create(
  persist(
    function (set) {
      return {
        theme: 'dark',
        accentColor: 'cyan',
        density: 'comfortable',
        reduceMotion: false,
        defaultLandingPage: '/',
        weekStartsOn: 'sunday',

        setTheme: function (theme) { set({ theme: theme }) },
        setAccentColor: function (id) { set({ accentColor: id }) },
        setDensity: function (density) { set({ density: density }) },
        setReduceMotion: function (value) { set({ reduceMotion: value }) },
        setDefaultLandingPage: function (path) { set({ defaultLandingPage: path }) },
        setWeekStartsOn: function (value) { set({ weekStartsOn: value }) },
      }
    },
    { name: 'ash-settings-storage-v2' }
  )
)
