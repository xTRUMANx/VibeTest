import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import { RouterProvider } from '@tanstack/react-router'
import router from './router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const theme = createTheme()
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)
