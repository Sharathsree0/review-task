import { Home } from "./home";
import { UserProvider } from "./UserProvider";

function App() {
  return (
    <UserProvider>
      <Home />
    </UserProvider>
  );
}

export default App;
