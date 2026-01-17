import Todo from "./Todo/Todo";
import Signup from "./Signup/Signup";
import { Route,Routes } from "react-router-dom";
import Login from "./Login/Login";
import NotFound from "./NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route path="/todo" element={<Todo/>}/>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/*" element={<NotFound/>} />
      </Routes>
    </>
  );
}

export default App;
