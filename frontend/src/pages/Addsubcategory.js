import React,{ useState } from 'react';
import { useParams,useNavigate } from "react-router-dom";
import axios from 'axios';


const Addsubcategory = () =>{
    var { valueid } = useParams();

   
    const [sname, setSname]=useState('')
    const [img1, setImg1]=useState('')
  
   
  const navigate=useNavigate();
  function handleSubmit(event){
    event.preventDefault();
  
    
    if(sname==="" || img1==="")
    {
        alert("Empty Field")
    } 
    else
    {
        const formdata = new FormData();
        formdata.append('cid',valueid);
        formdata.append('sname',sname);
        formdata.append('img1',img1);
  
        
        axios.post('http://localhost:8081/Subcategory1',formdata)
        .then(res=>{
          alert("Successfully Added")
          navigate(-1)
        })
        .catch(err=>console.log(err));
    }
  }
  
  
  
    return (
      
             
<div class="container shadow">

<br/>
<h4>Add Subcategory : </h4>
<form class="form" onSubmit={handleSubmit}>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="text" name="sname" 
      onChange={e=>setSname(e.target.value)} class="form-control"  placeholder="Subcategory"/>
    </div>
  </div>
  <br/><br/>
  

  <div class="form-group">
    <div class="col-sm-10">
        <input type="file"  name="img1" onChange={e=>setImg1(e.target.files[0])} />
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




 
                     
 
  
                  
              
  
  
              
         
    );
  }
export default Addsubcategory;