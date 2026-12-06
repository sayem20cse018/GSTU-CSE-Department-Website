/**
 * Root layout for /admin routes (login page lives here).
 * Intentionally minimal — no SiteHeader, no Navbar, no dark-invert wrapper.
 * The /admin/dashboard and other protected pages are under (admin)/admin/
 * and get AdminShell via that group's layout.
 */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
