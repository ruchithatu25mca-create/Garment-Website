import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import "../style.css"

const Addcategory = () =>{
    const [cname, setCname]=useState('')

  
  const navigate=useNavigate();
  function handleSubmit(event){
      event.preventDefault();
  
     if(cname === "")
     {
        alert("Empty field")
          
        }
        else{
            axios.post('http://localhost:8081/Category1',{cname})
          .then(res=>{
              if(res.data==="vm")
              {
                alert("Successfully Added")
                window.location.reload(false);
              }
          })
          .catch(err=>console.log(err));
        }   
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
<Link to="/Addcategory">
    <button type="button" class="btn btn-success btn-md">
         Category
    </button>
    </Link>
    <Link to="/Viewsubcategory">
    <button type="button" class="btn btn-info btn-md">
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
<div class="container">
<div class="row">
<div class="col-md-4 col-sm-12 shadow">
<br/>
<h4>Add Category : </h4>
<form class="form" onSubmit={handleSubmit}>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="text" name="cname" 
      onChange={e=>setCname(e.target.value)} class="form-control" id="inputPassword" placeholder="Category"/>
    </div>
  </div>
  <br/><br/>
  <div class="form-group">
  <div class="col-sm-10">
    <button class="btn btn-success">Add</button>
  </div>
  </div>
</form>
<br/><br/>
</div>


<div class="col-md-8 col-sm-12" style={{border:'1px solid orangered'}}>
  <h4>Category Details : </h4>
   <table class="table table-hover">
    <thead>
      <tr>
        <th>Category Id</th>
        <th>Category Name</th>
        <th>Add Sub Category</th>
      </tr>
    </thead>
    <tbody>
        
    {
                categoryData.map((category)=>{
                    return(
                        <tr>
                            <td>{category.cid}</td>
                            <td>{category.cname}</td>
                            <td>
                            <Link to={`/Addsubcategory/${category.cid}`}>
                                <button type="button" class="btn btn-danger btn-xs">
                                    <i class="fa fa-plus"> </i> Add
                                </button>
                            </Link>
                            </td>
                        </tr>
                    )
                })
            }     
    
    
    </tbody>
  </table>
</div>


 


</div>

</div>
</div> 
     
    );
}
export default Addcategory;