import React,{ useState, useEffect } from 'react';
import {  Link } from "react-router-dom";
import axios from 'axios';
import "../style.css"

  
const Navbar= () =>{
  function off()
  {
    document.getElementById("overlay").style.display = "none";
  }
    
  let userData=localStorage.getItem("userData")
 
  console.log(userData);
  function logout(){
    alert("logged out")
    localStorage.removeItem("userData");
    window.location.reload(false);
    window.location = '/';
  
  }


  let adminData=localStorage.getItem("adminData")
  console.log(adminData);
  function logout1(){
    alert("logged out")
    localStorage.removeItem("adminData");
    window.location.reload(false);
    window.location = '/';
  
  }
    const [subcategoryData, setsubcategoryData]=useState([]);
    function subCategory(valueid){
        
        const fetchData1=async()=>{

            try{
              document.getElementById("overlay").style.display = "block";
                const result=await axios.post("http://localhost:8081/Subcategory",{valueid});
                setsubcategoryData(result.data)
                console.log(result.data)
            }
            catch(err){
            console.log(err)
            }
        }
        fetchData1();
    }


    const [categoryData, setcategoryData]=useState([]);
    useEffect(()=>{
    fetchData();
    },[])
    
    const fetchData=async()=>{
        try{
            const result=await axios("http://localhost:8081/Category");
            setcategoryData(result.data)
        }
        catch(err){
           console.log(err)
        }
    }

 return ( 
<div>



<nav className="navbar navbar-default navbar-fixed-top fs shadow" role="navigation">

  <div className="navbar-header">
    <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1">
      <span className="sr-only">Toggle navigation</span>
      <span className="icon-bar"></span>
      <span className="icon-bar"></span>
      <span className="icon-bar"></span>
    </button>
    <a><img style={{height:'50px'}} src={require('../images/brand.jpeg')} alt="" /></a>
           
  </div>

  
  <div className="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
    <ul className="nav navbar-nav">

        <li onClick={off}><Link to="/"> Home </Link></li>
    
        <li className="dropdown">
            <a href="#" className="dropdown-toggle" data-toggle="dropdown">
              Category <b className="caret"></b></a>
            <ul className="dropdown-menu">
            {
                categoryData.map((category)=>{
                    return(
                        <li>
                            <a 
                            onMouseEnter={()=>subCategory(category.cid)}
                            >{category.cname}</a>
                        </li>
                    )
                })
            }  
            </ul>
        </li>

        <li onClick={off}><Link to="/Contactus"> Contact us </Link></li>

    
    </ul>

    <ul className="nav navbar-nav navbar-right">

    {
      localStorage.getItem("userData")?
      <>
          <li className="dropdown">
            <a href="#" className="dropdown-toggle" data-toggle="dropdown" onClick={off}>
              <i class="fa fa-user-o"> </i> My Profile <b className="caret"></b></a>
            <ul className="dropdown-menu">
            <li><Link to="/Myorder"><i class="fa fa-gift"> </i> My Orders  </Link></li> 
            <li><Link to="/Cart"><i class="fa fa-shopping-cart"> </i> Cart  </Link></li>  
            <li> <Link onClick={logout}><i class="fa fa-sign-out"> </i> Logout </Link> </li>
            </ul>
        </li>
         
        
      </>:
      <>
      <li onClick={off}><Link to="/Login"><i class="fa fa-sign-in"> </i> Login </Link></li> 
      </>
}
{
localStorage.getItem("adminData")?
      <>
         
         <li className="dropdown">
            <a href="#" className="dropdown-toggle" data-toggle="dropdown" onClick={off}>Welcome Admin <b className="caret"></b></a>
            <ul className="dropdown-menu">
            <li><Link to="/Addcategory"><i class="fa fa-inbox"> </i> Categories  </Link></li> 
            <li><Link to="/Viewsubcategory"><i class="fa fa-sitemap"> </i> Subcategory  </Link></li> 
            <li><Link to="/Viewproducts"><i class="fa fa-gift"> </i> Products  </Link></li> 
            <li><Link to="/Adminorder"><i class="fa fa-edit"> </i> Edit Orders  </Link></li> 
            <li><Link to="/Viewuser"><i class="fa fa-user"> </i> View Users  </Link></li> 
            <li> <Link onClick={logout1}><i class="fa fa-sign-out"> </i> Logout </Link> </li>
            </ul>
        </li>

      </>:
      <>
      <li onClick={off}><Link to="/Admin"><i class="fa fa-user-plus"> </i> Admin &nbsp;&nbsp;&nbsp;&nbsp; </Link></li>
      </>
}
&nbsp;&nbsp;&nbsp;&nbsp;
    </ul>
  </div>
</nav>




<div id="overlay" class="container" onClick={off}>
     <div class="row tp">
     

{
        subcategoryData &&  subcategoryData.map((subcategory)=>{
            return(
                <div>
                   
              


                   <Link to={`/Productlist/${subcategory.sid}`}>
  <div  class="col-sm-4 col-md-2">
    <div class="thumbnail">
    <img style={{height:'200px'}} src={'http://localhost:8081/'+subcategory.img} alt="...."/>
                          
           
      <div class="caption">
        <center><h4>{subcategory.sname}</h4></center>
     
      </div>
    </div>
  </div>
  </Link>
</div>


	
                   )
                })
            }   
            </div>		
  </div>   
</div>   
  );
}
export default Navbar;