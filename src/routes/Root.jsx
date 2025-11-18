import { NavLink, Outlet } from 'react-router-dom'

export default function Root() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <NavLink
            to="/"
            className="text-xl font-semibold text-emerald-600 hover:text-emerald-700"
          >
            Recipe Explorer
          </NavLink>
          <nav className="flex gap-4 text-sm font-medium">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded px-3 py-2 transition ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/recipes"
              className={({ isActive }) =>
                `rounded px-3 py-2 transition ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              Recipes
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  )
}
