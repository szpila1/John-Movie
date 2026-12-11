import { useState } from 'react'
import './App.css'
import ListOfMovies from './pages/ListOfMovies'
import Movie from './pages/Movies'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorElement from './components/ErrorComponent';
import Layout from './components/Layout'
import WatchList from './pages/WatchList'
import MyReviews from './pages/MyReviews'


function App() {
  const [count, setCount] = useState(0)

      const router = createBrowserRouter([
          {
            path: '/',
            errorElement: <ErrorElement/>,
            element: <Layout/>,
            children: [
              {
                index: true,
                element: <Home />
              },
              {
                path: '/movies',
                children: [
                  {
                    index: true,
                    element: <ListOfMovies/>
                  },
                  {
                    path: ':movieId',
                    element: <Movie/>
                  }
                ]
                },
                {
                  path: '/watchList',
                  element: <WatchList/>
                },
                {
                  path: '/reviews',
                  element: <MyReviews/>
                },
            ]
          }
        ])
      
        return (
          <>
            <RouterProvider router={router}/>
          </>
        )
  
}

export default App
