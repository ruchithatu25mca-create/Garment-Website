import React,{ useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import "../style.css";


const Editproducts = () =>{
    var { eppid} = useParams();

    const [subcategoryData, setsubcategoryData]=useState([]);
    
 
        const fetchData1=async()=>{

            try{
                const result=await axios.post("http://localhost:8081/Editproduct",{eppid});
                setsubcategoryData(result.data)
                console.log(result.data)
            }
            catch(err){
            console.log(err)
            }
        }
        useEffect(()=>{
            fetchData1();
            },[])
    


            const [pname, setPname]=useState('')
            const [quantity, setQuantity]=useState('')
            const [price, setPrice]=useState('')
            const [description, setDescription]=useState('')
            const [recommended, setRecommended]=useState('')
          
           
          const navigate=useNavigate();
          function handleSubmit(event){
            event.preventDefault();
          
        
            if(pname==="" || quantity==="" || price==="" || description==="" || recommended==="")
            {
                alert("Empty Field")
            } 
            else
            {                
                axios.post('http://localhost:8081/Editproduct1',{pname,quantity,price,description,recommended,eppid})
                .then(res=>{
                  alert("Product Updated")
                    navigate(-1)
                })
                .catch(err=>console.log(err));
            }
          }
          
          

 
  return (
    
<div>

                {
               subcategoryData && subcategoryData.map((subcategory)=>{
                    return(

<div class="container">

                        <h4>Add Products : </h4>
<form class="form" onSubmit={handleSubmit}>

  <div class="form-group">
    <div class="col-sm-10">
      <p>{subcategory.pname}</p>
      <input type="text" name="pname" 
      onChange={e=>setPname(e.target.value)} class="form-control"  placeholder="Produuct name"/>
    </div>
  </div>
  <br/><br/><br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
    <p>{subcategory.quantity}</p>
      <input type="number" name="quantity"
      onChange={e=>setQuantity(e.target.value)} class="form-control"  placeholder="Quantity"/>
    </div>
  </div>
  <br/><br/><br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
    <p>{subcategory.price}</p>
      <input type="number" name="price" 
      onChange={e=>setPrice(e.target.value)} class="form-control"  placeholder="Price"/>
    </div>
  </div>
  <br/><br/><br/><br/>

  <div class="form-group">
    <div class="col-sm-10">
    <p>{subcategory.description}</p>
      <input type="text" name="description" 
      onChange={e=>setDescription(e.target.value)} class="form-control"  placeholder="Description"/>
    </div>
  </div>
  <br/><br/><br/><br/>
  

  <div class="form-group">
    <div class="col-sm-10">
    <p>{subcategory.recommended}</p>
      <input type="number" name="recommended" 
      onChange={e=>setRecommended(e.target.value)} class="form-control"  placeholder="Recommended"/>
    </div>
  </div>
  <br/><br/><br/><br/>


  <div class="form-group">
    <div class="col-sm-10">
        <button class="btn btn-success">Add</button>
    </div>
  </div>
  
</form>
</div>

                        
                           
                        )
                    })
                }     
</div>
    
    );
}

export default Editproducts;