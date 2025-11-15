import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import "../style.css"

const Viewproducts = () =>{
    

  const [subcategoryData, setsubcategoryData]=useState([]);
  useEffect(()=>{
  fetchData();
  },[])
  
  const fetchData=async()=>{
      try{
          const result=await axios("http://localhost:8081/Product1");
          setsubcategoryData(result.data)
      }
      catch(err){
         console.log(err)
      }
  }


  function deleteproduct(deletequantity){
        
    const fetchData1=async()=>{

        try{
            const result=await axios.post("http://localhost:8081/Deletequantity",{deletequantity});
            console.log(result.data)
            alert("Product Removed")
            fetchData();
        }
        catch(err){
        console.log(err)
        }
    }
    fetchData1();
}



return (
<div>
<Link to="/Addcategory">
    <button type="button" class="btn btn-info btn-md">
         Category
    </button>
    </Link>
    <Link to="/Viewsubcategory">
    <button type="button" class="btn btn-info btn-md">
         Subcategory
    </button>
    </Link>
    <Link to="/Viewproducts">
    <button type="button" class="btn btn-success btn-md">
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
  <h4>Product Details : </h4>
   <table class="table table-hover">
    <thead>
      <tr>
        <th>P-Id</th>
        <th>C-Id</th>
        <th>S-Id</th>
        <th>Name</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Description</th>
        <th>Date</th>
        <th>flag</th>
        <th>Image</th>
        <th>Update</th>

      </tr>
    </thead>
    <tbody>
        
    {
                subcategoryData.map((subcategory)=>{
                    return(
                        <>
                        <tr>
                            <td>{subcategory.pid}</td>
                            <td>{subcategory.cid}</td>
                            <td>{subcategory.sid}</td>
                            <td>{subcategory.pname}</td>
                            <td>{subcategory.quantity}</td>
                            <td>{subcategory.price}</td>
                            <td>{subcategory.description}</td>
                            <td>{subcategory.dt}</td>
                            <td>{subcategory.recommended}</td>
                            <td>
                                <img style={{width:'80px'}} src={'http://localhost:8081/'+subcategory.img} alt="...."/>
                            </td>
                            <td>
                            <Link to={`/Editproducts/${subcategory.pid}`}>
                                <button type="button" class="btn btn-primary btn-xs">
                                    Edit
                                </button>
                            </Link>
                                <button  onClick={()=>deleteproduct(subcategory.pid)} class="btn btn-danger btn-xs" style={{marginTop:'2px'}}>
                                    Delete
                                </button>
                                <br/>
                            <Link to={`/Editimage/${subcategory.pid}`}>
                                <button type="button" class="btn btn-primary btn-xs" style={{marginTop:'2px'}}>
                                    Edit Image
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
export default Viewproducts;