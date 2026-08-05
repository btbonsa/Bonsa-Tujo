import React from 'react'

// Lightweight shim to avoid depending on react-router in this workspace.
// Exports a Link component and useLocation hook used in components.

export function Link({ to, children, ...props }: any) {
  return (
    <a href={to} {...props}>
      {children}
    </a>
  )
}

export function useLocation() {
  const [path, setPath] = React.useState(() => (typeof window !== 'undefined' ? window.location.pathname : '/'))
  React.useEffect(() => {
    const handler = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])
  return { pathname: path }
}

// Minimal stubs for router utilities that may be imported but aren't used at runtime here.
export function createBrowserRouter(..._args: any) {
  return {}
}

export function RouterProvider({ children }: any) {
  return children || null
}

// Outlet stub for nested routes
export function Outlet({ children }: any) {
  return children || null
}
