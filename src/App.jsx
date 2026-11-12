import { Route, Routes,  } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Main from './components/Main/Main'
import TransactionForm from "./components/TransactionForm/TransactionForm";
import Setting from "./components/Settings/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" index element={<Main />}></Route>
        <Route path="/transaction_form" element={<TransactionForm />}></Route>
        <Route path="/setting" element={<Setting />}></Route>
      </Route>
    </Routes>
  )
}