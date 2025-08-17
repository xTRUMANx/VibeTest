import { useQuery } from '@tanstack/react-query'
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemText,
  Container,
  Button,
  Avatar,
  Stack,
  CircularProgress,
} from '@mui/material'
import { Link, Outlet } from '@tanstack/react-router'

const drawerWidth = 240

type UserInfo = {
  name?: string
  email?: string
  [key: string]: any
}

async function fetchUser(): Promise<UserInfo | null> {
  const url = import.meta.env.VITE_USER_INFO_URL
  if (!url) return null
  const res = await fetch(url, { credentials: 'include' })
  if (!res.ok) return null
  return res.json()
}

export default function Layout() {
  const { data: user, isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: fetchUser,
    staleTime: 1000 * 60 * 5,
  })

  const loginUrl = import.meta.env.VITE_LOGIN_URL ?? '/login'

  const initials = (name?: string) => {
    if (!name) return ''
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  return (
    <>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            VibeTest
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isLoading ? (
              <CircularProgress color="inherit" size={20} />
            ) : user ? (
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar>{initials(user.name)}</Avatar>
                <Typography variant="body1">{user.name ?? user.email}</Typography>
              </Stack>
            ) : (
              <Button color="inherit" component="a" href={loginUrl}>
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItemButton component={Link} to="/">
              <ListItemText primary="Home" />
            </ListItemButton>
            <ListItemButton component={Link} to="/about">
              <ListItemText primary="About" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, ml: `${drawerWidth}px`, p: 3 }}>
        <Toolbar />
        <Container sx={{ mt: 0 }}>
          <Outlet />
        </Container>
      </Box>
    </>
  )
}
