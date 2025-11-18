import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="rounded-2xl bg-white p-10 shadow-sm ring-1 ring-slate-100">
      <p className="text-sm uppercase tracking-wide text-emerald-500">
        Welcome
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">
        Discover new dishes step by step
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Browse curated recipes, open quick views, and dive into ingredients or
        cooking steps without leaving the page. Perfect for learning the basics
        of React Router.
      </p>
      <Link
        to="/recipes"
        className="mt-8 inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-white shadow-lg shadow-emerald-600/40 transition hover:bg-emerald-500"
      >
        Explore Recipes
      </Link>
    </section>
  )
}
