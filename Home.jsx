import { useContext } from "react";
import { UserContext } from "./UserContext";

export function Home() {
  const users = useContext(UserContext); 

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
