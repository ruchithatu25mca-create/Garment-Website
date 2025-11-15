import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import "../style.css"

const Viewuser = () =>{
    

  const [subcategoryData, setsubcategoryData]=useState([]);
  useEffect(()=>{
  fetchData();
  },[])

  
  const fetchData=async()=>{
      try{
          const result=await axios.post("http://localhost:8081/Viewuser");
          setsubcategoryData(result.data)
      }
      catch(err){
         console.log(err)
      }
  }


return (
<div>
<div class="container" style={{border:'1px solid orangered'}}>


<br/>
  <h4>User Details : </h4>
   <table class="table table-hover">
    <thead>
      <tr>
        <th>User-ID</th>
        <th>User Name</th>
        <th>Phone</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
        
    {
                subcategoryData.map((subcategory)=>{
                    return(
                        <>
                        <tr>
                            <td>{subcategory.uid}</td>
                            <td>{subcategory.uname}</td>
                            <td>{subcategory.mobile}</td>
                            <td>{subcategory.email}</td>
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
export default Viewuser;