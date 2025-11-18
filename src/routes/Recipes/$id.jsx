import { useEffect, useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { getRecipe } from '../../api/fakeApi'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    setLoading(true)
    getRecipe(id)
      .then((data) => {
        if (isMounted) setRecipe(data)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return <p className="text-center text-slate-500">Loading recipe...</p>
  }

  if (!recipe) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100">
        <p className="text-lg font-semibold text-slate-900">
          Recipe not found.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          The recipe you’re looking for might have been removed.
        </p>
        <Link
          to="/recipes"
          className="mt-6 inline-flex items-center rounded-full bg-emerald-600 px-5 py-2 text-white hover:bg-emerald-500"
        >
          Back to recipes
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-emerald-600 hover:text-emerald-500"
      >
        ← Back
      </button>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 md:grid md:grid-cols-2">
        <div className="h-64 w-full md:h-full">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-8">
          <p className="text-sm uppercase tracking-wide text-emerald-500">
            Recipe #{recipe.id}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {recipe.title}
          </h1>
          <p className="mt-4 text-base text-slate-600">{recipe.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="ingredients"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600"
            >
              View ingredients
            </Link>
            <Link
              to="steps"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600"
            >
              View steps
            </Link>
            <Link
              to="quickview"
              className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
            >
              Quick view
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 text-sm font-medium">
          {[
            { label: 'Ingredients', path: 'ingredients' },
            { label: 'Steps', path: 'steps' },
          ].map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        <div className="pt-6">
          <Outlet context={{ recipe }} />
        </div>
      </div>
    </div>
  )
}
