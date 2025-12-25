import { Routes, Route } from "react-router-dom"
import Users from "./Users"
import UserDetails from "./UserDetails"

function App() {
  return (
    <Routes>
      <Route path="/user/:id" element={<UserDetails />} />
      <Route path="/" element={<Users />} />
    </Routes>
  );
}

export default App
