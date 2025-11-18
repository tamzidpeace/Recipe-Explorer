import { StrictMode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import Root from './routes/Root.jsx'
import Home from './routes/Home.jsx'
import RecipesIndex from './routes/Recipes/Index.jsx'
import RecipeDetail from './routes/Recipes/$id.jsx'
import RecipeIngredients from './routes/Recipes/$id.ingredients.jsx'
import RecipeSteps from './routes/Recipes/$id.steps.jsx'
import RecipeQuickView from './routes/Recipes/$id.quickview.jsx'
import NotFound from './routes/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'recipes',
        children: [
          { index: true, element: <RecipesIndex /> },
          {
            path: ':id',
            element: <RecipeDetail />,
            children: [
              {
                index: true,
                element: (
                  <p className="text-sm text-slate-500">
                    Choose a tab to view ingredients or steps.
                  </p>
                ),
              },
              { path: 'ingredients', element: <RecipeIngredients /> },
              { path: 'steps', element: <RecipeSteps /> },
              { path: 'quickview', element: <RecipeQuickView /> },
            ],
          },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
