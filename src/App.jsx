import { Route, Routes,  } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Main from './components/Main/Main'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" index element={<Main />}></Route>
      </Route>
    </Routes>
  )
}