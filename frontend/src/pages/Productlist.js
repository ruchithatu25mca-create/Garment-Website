import React,{ useState, useEffect } from 'react';
import { Link,useParams,useNavigate } from "react-router-dom";
import axios from 'axios';
import "../style.css";

var v=0;
const Productlist = () =>{
    var { plvaluesid } = useParams();
    const [subcategoryData, setsubcategoryData]=useState([]);
    const [categoryData, setcategoryData]=useState([]);
    function logout(){
        
        const fetchData1=async()=>{

            try{
              
                const result=await axios.post("http://localhost:8081/Productlistdb",{plvaluesid});
                setsubcategoryData(result.data)
                console.log(result.data)
            }
            catch(err){
            console.log(err)
            }
        }
        fetchData1();
    }

   
    
    const fetchData=async()=>{
        try{
            const result=await axios("http://localhost:8081/Subcategory2");
            setcategoryData(result.data)
        }
        catch(err){
           console.log(err)
        }
    }



    useEffect(()=>{
		logout();
        fetchData();
        v=plvaluesid;
	}, [])

    if(v!==plvaluesid)
    {
        v=plvaluesid;
        logout();
    }


    function logout1(plvaluesid){
        
        const fetchData2=async()=>{

            try{
              
                const result=await axios.post("http://localhost:8081/Productlistdb",{plvaluesid});
                setsubcategoryData(result.data)
                console.log(result.data)
            }
            catch(err){
            console.log(err)
            }
        }
        fetchData2();
    }

  return (
    <div>
	
		<div class="container">
			<div class="row">
				<div class="col-sm-3 shadow">
					<div class="left-sidebar">
						<h2>Category</h2>
						<div class="panel-group category-products" id="accordian">					
							
							
                        {
       categoryData && categoryData.map((category)=>{
            return(
							<div class="panel panel-default">
								<div class="panel-heading">
									<h4 class="panel-title">
                                        <a onClick={()=>logout1(category.sid)}>{category.sname}</a></h4>
								</div>
							</div>
                                   )
                                })
                            } 		
                                
						</div>
                    </div>
				</div>
				
				<div class="col-sm-9 padding-right">
					<div class="features_items productlist">
						<h2 class="title text-center">Features Items</h2>
                        {
       subcategoryData && subcategoryData.map((subcategory)=>{
            return(
                <Link to={`/Productdetails/${subcategory.pid}`}>

            
						<div class="col-sm-4 col-md-4 hovershadow"  style={{border:'1px solid #E0E0E0'}}>
							<div class="product-image-wrapper">
								<div class="single-products">
									<div class="productinfo text-center">
                                    <img style={{height:'300px'}} src={'http://localhost:8081/'+subcategory.img} alt="...."/>
                                    <h4>{subcategory.pname}</h4>
                                        <p><b>Price : {subcategory.price} <span style={{color:'black'}}>Rs</span></b></p>
										
									</div>
									{/*<div class="product-overlay">
										<div class="overlay-content">
                                        <h2>{subcategory.pname}</h2>
										<p style={{color:'black'}}>{subcategory.description}</p>
                                    </div>
									</div>*/}
								</div>
							</div>
						</div>

                        </Link>
						
                        )
                    })
                } 		
						
					</div>
				</div>
			</div>
		</div>
	
	
</div>

        );
}

export default Productlist;