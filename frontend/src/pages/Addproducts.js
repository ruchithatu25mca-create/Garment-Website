import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams,useNavigate } from 'react-router-dom';
import "../style.css"


const Addproducts = () =>{
    var { valuecid,valuesid} = useParams();

  
    const [pname, setPname]=useState('')
    const [quantity, setQuantity]=useState('')
    const [price, setPrice]=useState('')
    const [description, setDescription]=useState('')
    const [dt, setDt]=useState('')
    const [recommended, setRecommended]=useState('')
    const [img1, setImg1]=useState('')
  
   
  const navigate=useNavigate();
  function handleSubmit(event){
    event.preventDefault();
  
    
    if(pname==="" || img1==="" || quantity==="" || price==="" || description==="" || dt==="" || recommended==="")
    {
        alert("Empty Field")
    } 
    else
    {
        const formdata = new FormData();
        formdata.append('cid',valuecid);
        formdata.append('sid',valuesid);
        formdata.append('pname',pname);
        formdata.append('quantity',quantity);
        formdata.append('price',price);
        formdata.append('description',description);
        formdata.append('dt',dt);
        formdata.append('recommended',recommended);
        formdata.append('img1',img1);
  
        
        axios.post('http://localhost:8081/Product',formdata)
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
<h4>Add Products : </h4>
<form class="form" onSubmit={handleSubmit}>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="text" name="pname" 
      onChange={e=>setPname(e.target.value)} class="form-control"  placeholder="Produuct name"/>
    </div>
  </div>
  <br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="number" name="quantity" 
      onChange={e=>setQuantity(e.target.value)} class="form-control"  placeholder="Quantity"/>
    </div>
  </div>
  <br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="number" name="price" 
      onChange={e=>setPrice(e.target.value)} class="form-control"  placeholder="Price"/>
    </div>
  </div>
  <br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="text" name="description" 
      onChange={e=>setDescription(e.target.value)} class="form-control"  placeholder="Description"/>
    </div>
  </div>
  <br/><br/>
  

  <div class="form-group">
    <div class="col-sm-10">
      <input type="date" name="dt" 
      onChange={e=>setDt(e.target.value)} class="form-control"  placeholder="Date"/>
    </div>
  </div>
  <br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
      <input type="number" name="recommended" 
      onChange={e=>setRecommended(e.target.value)} class="form-control"  placeholder="Recommended"/>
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
export default Addproducts;