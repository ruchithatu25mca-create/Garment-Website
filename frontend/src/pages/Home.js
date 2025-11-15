import React,{ useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import "../style.css"
const Home = () =>{

	const [subcategoryData, setsubcategoryData]=useState([]);
	useEffect(()=>{
	fetchData();
	},[])
	
	const fetchData=async()=>{
		try{
			const result=await axios("http://localhost:8081/Product2");
			setsubcategoryData(result.data)
		}
		catch(err){
		   console.log(err)
		}
	}

    return (
        <div>

		

<section id="slider">
		<div class="container">
			<div class="row">
				<div class="col-sm-12">
					<div id="slider-carousel" class="carousel slide" data-ride="carousel">
						<ol class="carousel-indicators">
							<li data-target="#slider-carousel" data-slide-to="0" class="active"></li>
							<li data-target="#slider-carousel" data-slide-to="1"></li>
							<li data-target="#slider-carousel" data-slide-to="2"></li>
						</ol>
						
						<div class="carousel-inner">
							<div class="item active">
								<div class="col-sm-6">
									<h1><span>Victorious</span>Garments</h1>
									<h2>Trending Collections</h2>
									<p>“We Missed You! Your Items Are Waiting”<br/>
                                       “Don't Lose These Deals – Last Chance to Complete Your Purchase”</p>
									<button type="button" class="btn btn-default get">Get it now</button>
								</div>
								<div class="col-sm-6">
                                <img src={require('../images/slider1.jpg')} className="girl img-responsive" alt="" />
           
								{/*<img src={require('../images/home/pricing.png')} className="pricing" alt="" />*/}
           	
									
								</div>
							</div>
							<div class="item">
								<div class="col-sm-6">
									<h1><span>Victorious</span>Garments</h1>
									<h2>Big sales starts now</h2>
									<p>“In Case You Missed It: Your Shopping Cart”<br/>
                                       “We Saved the Best for Last: Don't Miss Out on These Deals”</p>
									<button type="button" class="btn btn-default get">Get it now</button>
								</div>
								<div class="col-sm-6">
                                <img src={require('../images/slider4.jpg')} className="girl img-responsive" alt="" />
           
                                {/*<img src={require('../images/home/pricing.png')} className="pricing" alt="" />*/}

								</div>
							</div>
							
							<div class="item">
								<div class="col-sm-6">
									<h1><span>E</span>-SHOPPER</h1>
									<h2>Trending near you</h2>
									<p>Style is the way that you want to live </p>
									<button type="button" class="btn btn-default get">Get it now</button>
								</div>
								<div class="col-sm-6">
                                <img src={require('../images/slider2.jpg')} className="girl img-responsive" alt="" />
           
           <img src={require('../images/home/pricing.png')} className="pricing" alt="" />

								</div>
							</div>
							
						</div>
						
						<a href="#slider-carousel" class="left control-carousel hidden-xs" data-slide="prev">
							<i class="fa fa-angle-left"></i>
						</a>
						<a href="#slider-carousel" class="right control-carousel hidden-xs" data-slide="next">
							<i class="fa fa-angle-right"></i>
						</a>
					</div>
					
				</div>
			</div>
		</div>
	</section>

<div class="container">
	   <div class="recommended_items">
						<h2 class="title text-center">Recommended - Items</h2>
						
						<div id="recommended-item-carousel" class="carousel slide" data-ride="carousel">
							<div class="carousel-inner">
								<div class="item active">	
								{
                subcategoryData.map((subcategory)=>{
                    return(
						<Link to={`/Productdetails/${subcategory.pid}`}>

									<div class="col-sm-4 col-md-3">
										<div class="product-image-wrapper shadow">
											<div class="single-products">
												<div class="productinfo text-center"><br/>
												<img class="img-responsive" style={{height:'200px'}} src={'http://localhost:8081/'+subcategory.img} alt="...."/><br/><br/>
                         							<b>Price : <span style={{color:'orange'}}>{subcategory.price} Rs</span> </b>
													<p>{subcategory.pname}</p>
													<a class="btn btn-default add-to-cart"><i class="fa fa-shopping-cart"></i>View Details</a>
												</div>
												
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
	
        </div>
    );
}
export default Home;