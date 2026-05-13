import { useEffect, useState } from "react";
import { UserContext } from "./user-context";

export default function UserContextProvider({ children }) {
  const storedState = localStorage.getItem("watchList");
  const initialState = storedState ? JSON.parse(storedState) : [];
  const [watchList, setWatchList] = useState(initialState);

  useEffect(() => {
    localStorage.setItem("watchList", JSON.stringify(watchList));
  }, [watchList]);

  function addToWatchList(movie) {
    const isAddedToList = watchList.map((i) => i.id).includes(movie.id);

    if (!isAddedToList) {
      setWatchList((movies) => [...movies, movie]);
    }
  }

  function removeFromWatchList(movie) {
    setWatchList((movies) => movies.filter((i) => i.id !== movie.id));
  }

  return (
    <UserContext.Provider
      value={{ watchList, addToWatchList, removeFromWatchList }}
    >
      {children}
    </UserContext.Provider>
  );
}
