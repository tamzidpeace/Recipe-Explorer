const recipes = [
  {
    id: '1',
    title: 'Garden Fresh Pasta',
    description:
      'A bright and easy weeknight pasta loaded with cherry tomatoes, basil, and garlic.',
    image:
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      '8 oz spaghetti',
      '2 cups cherry tomatoes',
      '3 cloves garlic',
      '1/4 cup olive oil',
      'Fresh basil leaves',
      'Salt & pepper',
    ],
    steps: [
      'Cook pasta according to package instructions.',
      'Sauté garlic in olive oil until fragrant.',
      'Add tomatoes and simmer until softened.',
      'Toss pasta with sauce and basil, season to taste.',
    ],
  },
  {
    id: '2',
    title: 'Cozy Chickpea Curry',
    description:
      'Creamy coconut curry with chickpeas, spinach, and warming spices.',
    image:
      'https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      '1 tbsp coconut oil',
      '1 onion, diced',
      '2 cloves garlic',
      '1 tbsp curry powder',
      '1 can coconut milk',
      '2 cans chickpeas',
      '2 cups spinach',
    ],
    steps: [
      'Sauté onion until translucent, stir in garlic and curry powder.',
      'Pour in coconut milk and simmer for 5 minutes.',
      'Add chickpeas and cook until heated through.',
      'Stir in spinach until wilted and serve with rice.',
    ],
  },
  {
    id: '3',
    title: 'Citrus Glazed Salmon',
    description:
      'Pan-seared salmon finished with a honey-citrus glaze and herbs.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      '4 salmon fillets',
      '2 tbsp honey',
      'Juice of 1 orange',
      '1 tbsp soy sauce',
      '1 tsp grated ginger',
      'Fresh parsley',
    ],
    steps: [
      'Season salmon and sear in a hot skillet until nearly cooked.',
      'Whisk honey, orange juice, soy sauce, and ginger.',
      'Pour glaze into skillet and cook until slightly thickened.',
      'Spoon glaze over salmon and garnish with parsley.',
    ],
  },
]

const PAGE_SIZE = 6

export async function getRecipes({ q = '', page = 1 } = {}) {
  const query = q.trim().toLowerCase()
  const filtered = query
    ? recipes.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query) ||
          recipe.description.toLowerCase().includes(query),
      )
    : recipes

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const data = filtered.slice(start, start + PAGE_SIZE)

  return {
    data,
    pagination: {
      page: currentPage,
      totalPages,
      total: filtered.length,
    },
  }
}

export async function getRecipe(id) {
  const recipe = recipes.find((item) => item.id === String(id))
  return recipe ?? null
}
