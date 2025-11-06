import Header from "./components/Header";
import {Form} from "./components/Form";
import {BrowserRouter, Routes, Route} from "react-router";
import {Home} from "./components/Home";
import Contacts from "./components/Contacts";


function App() {
  return (
    <>
        <BrowserRouter>
        <Header />
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/form" element={<Form/>}/>
            <Route path="/contacts" element={<Contacts/>}/>
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
