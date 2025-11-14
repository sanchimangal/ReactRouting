
import './App.css'

import { createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import ParameterComp from './components/ParameterComp';
import Courses from './components/Courses';
import MockTest from './components/MockTest';
import Reports from './components/Reports';
import NotFound from './components/NotFound';
// step-1 creat Router
// iske under ek array hota h un sbhi router paths ka eg. home, about, etc..
const router = createBrowserRouter(
  // kese router ka use krke aap diff diff routes creat kr skte h
  [
    { //  see route kese bnta h , path addd kro , iss vale path p ye vala element load krna h
      path:"/" ,
      element: <div>
        <Navbar />
         <Home />
      </div>
    },
    { //  see route kese bnta h , path addd kro , iss vale path p ye vala element load krna h
      path:"/about" ,
      element: 
      <div>
         <Navbar />
       <About/>
      </div> 
    },
    { //  see route kese bnta h , path addd kro , iss vale path p ye vala element load krna h
      path:"/dashboard" ,
      element: 
      <div>
        <Navbar />
          <Dashboard />
      </div>  ,
      children:[
        {
          path : 'courses',
          element: <Courses />
        },
        {
          path:'mock-tests',
          element: <MockTest />
        },
        {
          path: 'reports',
          element: <Reports />
        }
      ] 
    }, 
    {
    path: "/student/:id",
    element:
    <div>
        <Navbar />
          <ParameterComp />
      </div> },
      
    
    {
      path:'*',
      element:<NotFound />
    }
  ]
);

function App() {
 

  return (
    
     <div>
      {/* step-3 application ko bta rha hota h ki ye vale routes de dena */}
     <RouterProvider router={router} />
     {/* <Navbar /> */}
     </div>
  )
}

export default App
