import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/HomePage";
import Movies from "./pages/MoviesPage";
import MovieDetails from "./pages/MovieDetailsPage";
import SearchResults from "./pages/SearchResultsPage";
import UserWatchList from "./pages/UserWatchListPage";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/LoginStatePage";
import Register from "./pages/RegisterPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "movies", element: <Movies /> },
      { path: "movies/:id", element: <MovieDetails /> },
      { path: "search", element: <SearchResults /> },
      { path: "watchList", element: <UserWatchList /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
