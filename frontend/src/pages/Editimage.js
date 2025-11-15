import React,{ useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import "../style.css";


const Editimage = () =>{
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
    


            const [img1, setImg1]=useState('')
          
           
          const navigate=useNavigate();
          function handleSubmit(event){
            event.preventDefault();
          
        
            if(img1==="")
            {
                alert("Empty Field")
            } 
            else
            {             
                const formdata = new FormData();
                formdata.append('img1',img1);
                formdata.append('eppid',eppid);   
                axios.post('http://localhost:8081/Editimage',formdata)
                .then(res=>{
                  alert("Image Updated")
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

  <div class="form-group" >
  
    <img src={'http://localhost:8081/'+subcategory.img} alt="...."/>
                         
  
 <br/><br/>

 
 <input type="file"  name="img1" onChange={e=>setImg1(e.target.files[0])} class="form-control"/>
  
  </div>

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

export default Editimage;