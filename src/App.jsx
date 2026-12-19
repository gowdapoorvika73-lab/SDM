//import
//function
//export

import React from "react";
import Card from"./components/Card"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import State from "./components/State";
import Form from "./components/Form";
function app(){
  //javascript
return(//design
<>
<BrowserRouter>
<Routes>
  <Route path="/"element={<Home/>}/>
  <Route path="/sdm" element={<About/>}/>
  <Route path="/product" element={<Product/>}/>
  <Route path="/state"element={<State/>}/>
  <Route path="/form" element={<Form/>}/>
  </Routes>
</BrowserRouter>

</>
)
}
export default app;