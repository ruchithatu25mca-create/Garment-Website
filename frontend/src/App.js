import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Addcategory from "./pages/Addcategory"
import Register from "./pages/Register"
import Admin from './pages/Admin';
import Login from './pages/Login';
import Addsubcategory from './pages/Addsubcategory';
import Viewsubcategory from './pages/Viewsubcategory';
import Addproducts from './pages/Addproducts';
import Viewproducts from './pages/Viewproducts';
import Aboutus from './pages/Aboutus';
import Contactus from './pages/Contactus';
import Productlist from './pages/Productlist';
import Productdetails from './pages/Productdetails';
import Cart from './pages/Cart';
import Myorder from './pages/Myorder';
import Editproducts from './pages/Editproducts';
import Editimage from './pages/Editimage';
import Adminorder from './pages/Adminorder';
import Viewuser from './pages/Viewuser';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' exact element={<Home/>} />
        <Route path='/Login' exact element={<Login/>} />
        <Route path='/Register' exact element={<Register/>} />
        <Route path='/Admin' exact element={<Admin/>} />
        <Route path='/Addcategory' exact element={<Addcategory/>} />
        <Route path='/Addsubcategory/:valueid' exact element={<Addsubcategory/>} />
        <Route path='/Viewsubcategory' exact element={<Viewsubcategory/>} />
        <Route path='/Addproducts/:valuecid/:valuesid' exact element={<Addproducts/>} />
        <Route path='/Viewproducts' exact element={<Viewproducts/>} />
        <Route path='/Contactus' exact element={<Contactus/>} />
        <Route path='/Aboutus' exact element={<Aboutus/>} />
        <Route path='/Productdetails/:pdpid' exact element={<Productdetails/>} />
        <Route path='/Productlist/:plvaluesid' exact element={<Productlist/>} />
        <Route path='/Cart' exact element={<Cart/>} />
        <Route path='/Myorder' exact element={<Myorder/>} />
        <Route path='/Editproducts/:eppid' exact element={<Editproducts/>} />
        <Route path='/Editimage/:eppid' exact element={<Editimage/>} />
        <Route path='/Adminorder' exact element={<Adminorder/>} />
        <Route path='/Viewuser' exact element={<Viewuser/>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

