import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import "../style.css"

const Viewsubcategory = () =>{
    

  const [subcategoryData, setsubcategoryData]=useState([]);
  useEffect(()=>{
  fetchData();
  },[])
  
  const fetchData=async()=>{
      try{
          const result=await axios("http://localhost:8081/Subcategory2");
          setsubcategoryData(result.data)
      }
      catch(err){
         console.log(err)
      }
  }

return (
<div>
<Link to="/Addcategory">
    <button type="button" class="btn btn-info btn-md">
         Category
    </button>
    </Link>
    <Link to="/Viewsubcategory">
    <button type="button" class="btn btn-success btn-md">
         Subcategory
    </button>
    </Link>
    <Link to="/Viewproducts">
    <button type="button" class="btn btn-info btn-md">
        Products
    </button>
    </Link>
    <Link to="/Adminorder">
    <button type="button" class="btn btn-info btn-md pull-right">
        Edit Orders&nbsp;&nbsp;&nbsp;&nbsp;
    </button>
    </Link>
<br/><br/>
<div class="container" style={{border:'1px solid orangered'}}>


<br/>
  <h4>Subcategory Details : </h4>
   <table class="table table-hover">
    <thead>
      <tr>
        <th>Category Id</th>
        <th>Subcategory Id</th>
        <th>Subcategory Name</th>
        <th>Subcategory Image</th>
        <th>Add Products</th>
      </tr>
    </thead>
    <tbody>
        
    {
                subcategoryData.map((subcategory)=>{
                    return(
                        <>
                        <tr>
                            <td>{subcategory.cid}</td>
                            <td>{subcategory.sid}</td>
                            <td>{subcategory.sname}</td>
                            <td>
                                <img style={{width:'80px'}} src={'http://localhost:8081/'+subcategory.img} alt="...."/>
                            </td>
                            <td>
                            <Link to={`/Addproducts/${subcategory.cid}/${subcategory.sid}`}>
                                <button type="button" class="btn btn-danger btn-xs">
                                    <i class="fa fa-plus"> </i> Add
                                </button>
                            </Link>
                            </td>
                        </tr>
                        
                        </>
                    )
                })
            }     
    
    
    </tbody>
  </table>
</div>
    </div> 
    );
}
export default Viewsubcategory;