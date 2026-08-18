import { Outlet, Link } from 'react-router-dom'
import PublicNavbar from '../components/PublicNavbar'
import Logo from '../components/Logo'

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-brand-border/60 mt-24">
      <div className="container-max px-4 md:px-12 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <Logo size={26} />
          <p className="mt-4 text-[14px] text-on-surface-variant max-w-xs leading-6">
            The autonomous career co-pilot that takes engineering students from campus to Google, Amazon, Microsoft, and beyond.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            ['Journey', '/journey'],
            ['Pricing', '/pricing'],
            ['Opportunity Radar', '/app/jobs'],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ['About', '/about'],
            ['Log in', '/login'],
            ['Get started', '/signup'],
          ]}
        />
      </div>
      <div className="container-max px-4 md:px-12 py-6 border-t border-brand-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[12px] text-on-surface-variant">© 2026 NextGen Hub. From campus to Google.</p>
        <p className="text-[12px] text-on-surface-variant">Built for engineering students, everywhere.</p>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-label-sm text-on-surface text-[13px] font-semibold mb-4">{title}</p>
      <ul className="flex flex-col gap-3">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-[13px] text-on-surface-variant hover:text-primary transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
