import React,{ useState, useEffect } from 'react';
import { Link,useParams,useNavigate } from "react-router-dom";
import axios from 'axios';
import "../style.css"

const Productdetails = () =>{

  var aver=0;
  let userData=localStorage.getItem("userData");
  const [uname, setUname]=useState('')
  const [review, setReview]=useState('')
  const [rating, setRating]=useState('')
  var {pdpid} = useParams();
  function login()
  {
    alert("Please Login");
  }
  function live(v)
  {
    document.getElementById("demo").innerHTML = v;
  }
  const [categoryData, setcategoryData]=useState([]);
  const [grData, setgrData]=useState([]);

  useEffect(()=>{
    fetchData();
    ratingdata();
    gr();
  }, [])


  function addcart()
  {
    const ac=async()=>{
      try{
          const result=await axios.post("http://localhost:8081/Addcart",{pdpid,userData});
          if(result.data=="vm")
          {
            alert("Already added")
          }
          else
          {
          alert("Item added to cart");
          }
      }
      catch(err){
         console.log(err)
      }
      
  }
  ac();
  }

  const gr=async()=>{
    try{
        const result=await axios.post("http://localhost:8081/Gr",{pdpid});
        setgrData(result.data)
        //aver=result.data[0].average;
        //alert(aver)
    }
    catch(err){
       console.log(err)
    }
}


  const fetchData=async()=>{
    try{
        const result=await axios.post("http://localhost:8081/Getproducts",{pdpid});
        setcategoryData(result.data)
    }
    catch(err){
       console.log(err)
    }
}


function handleSubmit(event){
  event.preventDefault();
  
  if(uname==="" || review==="" || rating==="")
  {
      alert("Empty Field")
  }
  else
  {
    if(rating==0)
    {
      alert("Provide Rating")
    }
    else
    {
      axios.post('http://localhost:8081/Addreview',{uname,review,rating,pdpid,userData})
      .then(res=>{
          if(res.data==="Success")
          {
              localStorage.setItem("adminData","1")
          alert("Review Added")
          ratingdata();
          gr();
          }
          else{
              alert("Something went wrong")
          }
      })
      .catch(err=>console.log(err));
    }
  }
}


const [ratingData, setratingData]=useState([]);
    
    const ratingdata=async()=>{
      try{
        const result=await axios.post("http://localhost:8081/Getrating",{pdpid});
        setratingData(result.data)
    }
    catch(err){
       console.log(err)
    }
    }


  return (
 <div>
  <section>
		<div class="container">
    {
       categoryData && categoryData.map((category)=>{
            return(
              <div>						
					<div class="product-details">
						<div class="col-sm-5">
							<div class="view-product shadow">
              <img  src={'http://localhost:8081/'+category.img} alt="...."/>
            </div>
							{/*<div id="similar-product" class="carousel slide" data-ride="carousel">
								    <div class="carousel-inner">
										<div class="item active">
										  <a href=""><img src="images/product-details/similar1.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar2.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar3.jpg" alt=""/></a>
										</div>
										<div class="item">
										  <a href=""><img src="images/product-details/similar1.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar2.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar3.jpg" alt=""/></a>
										</div>
										<div class="item">
										  <a href=""><img src="images/product-details/similar1.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar2.jpg" alt=""/></a>
										  <a href=""><img src="images/product-details/similar3.jpg" alt=""/></a>
										</div>
									</div>
								  <a class="left item-control" href="#similar-product" data-slide="prev">
									<i class="fa fa-angle-left"></i>
								  </a>
								  <a class="right item-control" href="#similar-product" data-slide="next">
									<i class="fa fa-angle-right"></i>
								  </a>
                </div> */}

						</div>
						<div class="col-sm-7">
							<div class="product-information">
								<img src="images/product-details/new.jpg" class="newarrival" alt="" />
								<h2>{category.pname}</h2>
                {
       grData && grData.map((gr)=>{
            return(
<>
              {(() => {
                if (Math.round(gr.average) == 1) {
                  return (
                    <h4>Rating : <i style={{color:'orangered'}} class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i></h4>
                  )
                } 
                else if(Math.round(gr.average) == 2) {
                  return (
                    <h4>Rating : <i style={{color:'orange'}}  class="fa fa-star"></i>
                    <i style={{color:'orange'}}  class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i></h4>
                  )
                }
                else if(Math.round(gr.average) == 3) {
                  return (
                    <h4>Rating : <i style={{color:'orange'}} class="fa fa-star"></i>
                    <i style={{color:'orange'}}  class="fa fa-star"></i>
                    <i style={{color:'orange'}}  class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i></h4>
                  )
                }
                else if(Math.round(gr.average) == 4) {
                  return (
                    <h4>Rating : <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i class="fa fa-star"></i></h4>
                  )
                }
                else if(Math.round(gr.average) == 5) {
                  return (
                    <h4>Rating : <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i>
                      <i style={{color:'orange'}}  class="fa fa-star"></i></h4>
                  )
                }
                else{
                  return (
                    <h4>Rating : <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i></h4>
                  )
                }
              })()}
              

</>
                )
              })
          } 
                

                {(() => {
        if (category.quantity == 0) {
          return (
            <h4><b>Availability :</b> <span style={{color:'orangered'}}>Out of Stock</span></h4>
          )
        } 
        else {
          return (
            <h4><b>Availability :</b> <span style={{color:'green'}}>In Stock</span></h4>
          )
        }
      })()}
                  
                    
                  
								    <h4>Description :</h4><p><b>{category.description}</b></p>
                  
       
                <br/>
                <h4>Rs {category.price}</h4>
                <br/>

								<span>

                {(() => {
        if (category.quantity == 0) {
          return (
            <></>
          )
        } 
        else {
          return (
           
<>
{
                  localStorage.getItem("userData")?
                  <>
									<button onClick={addcart} class="btn btn-fefault cart">
										<i class="fa fa-shopping-cart"></i>
										Add to cart
									</button>
                  </>:
                  <>
                  <button onClick={login} class="btn btn-fefault cart">
										<i class="fa fa-shopping-cart"></i>
										Add to cart
									</button>
                  </>
                  }

</>


          )
        }
      })()}


                 





								</span>
							</div>
						</div>
					</div>
					
					<div class="category-tab shop-details-tab">
						<div class="col-sm-12">
							<ul class="nav nav-tabs">
								<li class="active"><a href="#reviews" data-toggle="tab">Reviews</a></li>
							</ul>
						</div>
						<div class="tab-content">
							
					
							
							<div class="tab-pane fade active in" id="reviews" >
								<div class="col-sm-12">
                {
       ratingData && ratingData.map((rating)=>{
            return(
              <div>
									<ul>
										<li><a href=""><i class="fa fa-user"></i>{rating.uname}</a></li>
									</ul>
									<p>{rating.comments}</p>
								
									<hr/>
                  </div>
                  )
                })


            } 	
            <div class="shadow" style={{padding:'40px'}}>
            	<p><b>Write Your Review</b></p>
									<form onSubmit={handleSubmit}>
										<span>
                      Name :<br/>
											<input type="text" name="uname" 
                      onChange={e=>setUname(e.target.value)} placeholder="Your Name"/><br/><br/>
                      Rating (1 to 5) :
                      <div class="row">
                          <div class="col-md-6">
                          <input type="range" name="rating" min="0" max="5" style={{width:'100%'}}
                      onChange={e=>{setRating(e.target.value);live(e.target.value)}}/>
                          </div>
                          <div class="col-md-6"><span id="demo"></span></div>
                      </div>
                      
                      
                 

                    </span>
											{/*<input type="text" name="review" 
                      onChange={e=>setReview(e.target.value)} placeholder="Review"/><br/><br/>*/}
                    Review :<br/>
										<textarea name="review" onChange={e=>setReview(e.target.value)}></textarea>
										
                    
                    <br/><br/>
                    
                    {
                  localStorage.getItem("userData")?
                  <>
										<button class="btn btn-default pull-right">
											Submit
										</button>
                    </>:
                    <button onClick={login} class="btn btn-default pull-right">
                    Submit
                  </button>
                    }

									</form>
                  </div>
								</div>
							</div>
							
						</div>
					</div>
        </div>
           )
          })
      } 	
		</div>
	</section>
	
 </div>

        );
}

export default Productdetails;