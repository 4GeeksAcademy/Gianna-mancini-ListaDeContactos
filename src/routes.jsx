// Import necessary components and functions from react-router-dom.

import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { AddContact } from "./pages/AddContact";
import { EditContact } from "./pages/EditContact";

export const router = createBrowserRouter(
    createRoutesFromElements(
      
      <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >

       
        <Route path= "/" element={<Home />} />
        <Route path="/create-contact" element={<AddContact />} />
        <Route path="/update-contact" element={<EditContact />} />
      </Route> 
    )
); 
