import { useContext } from "react";
import { UserContext } from "../contexts/user-context";
import WatchList from "../components/WatchList";

export default function UserWatchList() {
  const { watchList, removeFromWatchList } = useContext(UserContext);
  return (
    <WatchList
      movies={watchList}
      title="WatchList"
      removeFromWatchList={removeFromWatchList}
    />
  );
}
