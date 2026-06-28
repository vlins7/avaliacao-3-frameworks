import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  theme: {
    defaultTheme: 'gameDark',
    themes: {
      gameDark: {
        dark: true,
        colors: {
          primary: '#00E5FF', // cyan neon
          secondary: '#FF4081', // pink neon
          background: '#0A0E1A', // deep dark blue
          surface: '#111827', // dark card
          'surface-variant': '#1A2235',
          accent: '#FFD700', // gold
          success: '#00E676',
          warning: '#FF9100',
          error: '#FF1744',
          info: '#00B0FF',
          'on-background': '#E0E6F0',
          'on-surface': '#E0E6F0',
          'on-primary': '#000000',
          'on-secondary': '#000000',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      elevation: 0,
    },
    VCard: {
      rounded: 'xl',
      elevation: 4,
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
    },
  },
})
