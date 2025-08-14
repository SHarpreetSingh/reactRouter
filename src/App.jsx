import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import AppLayout from './Component/Layout/AppLayout'
import Error from './pages/Error'
import getMovies from './pages/GetMovies'
import Movies from './pages/Movies'
import MoviesDetails from './pages/MoviesDetails'
import getMoviesByMovieId from './Api/GetMoviesByMovieId'
import { Conatct, contactData } from './pages/Conatct'
import Post from './pages/Post'
import { Accordion } from './Component/UI/Accord'


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "/home",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/movies",
          element: <Movies />,
          loader: getMovies
        },
        {
          path: "/movies/:movieId",
          element: <MoviesDetails />,
          loader: getMoviesByMovieId
        },
        {
          path: "/contact",
          element: <Conatct />,
          action: contactData
        },
        {
          path: "/post",
          element: <Post />,
        },
        {
          path: "/accord",
          element: <Accordion/>
        }
      ]
    },
  ])

  return <RouterProvider router={router} />
}

export default App
