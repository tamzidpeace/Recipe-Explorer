import { useOutletContext } from 'react-router-dom'

export default function RecipeIngredients() {
  const { recipe } = useOutletContext() ?? {}

  if (!recipe) {
    return (
      <p className="text-sm text-slate-500">
        Select a recipe to see its ingredients.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {recipe.ingredients.map((ingredient) => (
        <li
          key={ingredient}
          className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
        >
          {ingredient}
        </li>
      ))}
    </ul>
  )
}
