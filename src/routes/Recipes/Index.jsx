import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getRecipes } from '../../api/fakeApi'

export default function RecipesIndex() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const pageParam = Number(searchParams.get('page') ?? 1)
  const page = Number.isNaN(pageParam) ? 1 : Math.max(1, pageParam)

  const [recipes, setRecipes] = useState([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(query)

  useEffect(() => {
    setSearchTerm(query)
  }, [query])

  useEffect(() => {
    let isMounted = true
    setLoading(true)

    getRecipes({ q: query, page })
      .then((result) => {
        if (!isMounted) return
        setRecipes(result.data)
        setPagination(result.pagination)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [query, page])

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (searchTerm.trim()) {
      params.set('q', searchTerm.trim())
    }
    params.set('page', '1')
    setSearchParams(params)
  }

  const goToPage = (nextPage) => {
    const params = new URLSearchParams()
    if (query.trim()) {
      params.set('q', query.trim())
    }
    params.set('page', String(nextPage))
    setSearchParams(params)
  }

  return (
    <section>
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Recipes</h1>
          <p className="text-sm text-slate-500">
            Browse and search for recipes. Click one to see the details.
          </p>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="flex w-full max-w-sm items-center gap-2"
        >
          <input
            type="search"
            placeholder="Search recipes..."
            className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button
            type="submit"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
          >
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <p className="mt-10 text-center text-slate-500">Loading recipes...</p>
      ) : recipes.length === 0 ? (
        <p className="mt-10 text-center text-slate-500">
          No recipes found for “{query || 'all'}”.
        </p>
      ) : (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {recipes.map((recipe) => (
              <Link
                key={recipe.id}
                to={`/recipes/${recipe.id}`}
                className="group flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      {recipe.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {recipe.description}
                    </p>
                  </div>
                  <span className="mt-auto text-sm font-medium text-emerald-600">
                    View details →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4 text-sm font-medium text-slate-600">
              <button
                className="rounded-full border border-slate-200 px-4 py-2 transition enabled:hover:border-emerald-500 enabled:hover:text-emerald-600"
                disabled={pagination.page <= 1}
                onClick={() => goToPage(pagination.page - 1)}
              >
                Previous
              </button>
              <span>
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                className="rounded-full border border-slate-200 px-4 py-2 transition enabled:hover:border-emerald-500 enabled:hover:text-emerald-600"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => goToPage(pagination.page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
