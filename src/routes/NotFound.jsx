import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald-500">
        404
      </p>
      <h1 className="text-4xl font-bold text-slate-900">
        Oops! Page not found.
      </h1>
      <p className="max-w-xl text-base text-slate-600">
        The recipe you are looking for might have been removed or relocated. Try
        heading back to the list of recipes.
      </p>
      <Link
        to="/"
        className="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-white transition hover:bg-emerald-500"
      >
        Go Home
      </Link>
    </div>
  )
}
