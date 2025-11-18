import { useOutletContext } from 'react-router-dom'

export default function RecipeSteps() {
  const { recipe } = useOutletContext() ?? {}

  if (!recipe) {
    return (
      <p className="text-sm text-slate-500">
        Select a recipe to read the steps.
      </p>
    )
  }

  return (
    <ol className="space-y-4">
      {recipe.steps.map((step, index) => (
        <li key={step} className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500">
            Step {index + 1}
          </p>
          <p className="mt-1 text-sm text-slate-700">{step}</p>
        </li>
      ))}
    </ol>
  )
}
