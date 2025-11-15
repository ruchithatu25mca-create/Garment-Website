import React,{ useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../style.css"
const Adminorder= () =>{
    let userData=localStorage.getItem("userData");
    const [cart, setCart]=useState('')


    function orderstatus(oid,uid,status)
    {
        alert(status)
        const fetchData1=async()=>{

            try{
                const result=await axios.post("http://localhost:8081/Orderstatus",{oid,uid,status});
                console.log(result.data)
                alert("Status Updated")
                getcart();
            }
            catch(err){
            console.log(err)
            }
        }
        fetchData1();
    }
 
    useEffect(()=>{
        getcart();
      }, [])
    const getcart=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Getmyorder4");
            setCart(result.data)
            //aver=result.data[0].average;
            //alert(aver)
        }
        catch(err){
           console.log(err)
        }
    }
var oid1;
var i=1;
var price1=0;
var p=0;
var count=0;
var c=0;
    function f(oid,price)
    {
        if(i==1)
        {
          oid1=oid;
          i++;
        }
        if(oid1!=oid)
        {
          oid1=oid;
          p=price1;
          price1=0;
          c=count;
          count=0;
          price1=price+price1;
          count++;
          if(price==0)
          {
            return(<tr><td colSpan={7}>
              <b>Price : {p}</b><br/>
              <b>Total No of Items : {c}</b><hr/><br/><br/>
              </td></tr>)
          }
          else
          {
          return(<><tr><td colSpan={7}>
            <b>Price : {p}</b><br/>
            <b>Total No of Items : {c}</b><hr/><br/><br/>
            </td></tr>     <tr style={{backgroundColor:'orangered'}}>
      <th>Product</th>
      <th>User-ID</th>
      <th>Order-id</th>
        
        <th>Price</th>
        <th>Quantity</th>
		    <th>TotalPrice</th>
        
        <th>Date</th>
        <th>Address</th>
        <th>Order Status</th>
        <th>Update Status</th>
      </tr></>)
          }
        }
        else
        {
          price1=price+price1;
          count++;
        }

        
    }



    const [cartview, setCartview]=useState('')
    function viewuser(uid)
    {
            const fetchData2=async()=>{
                try{
                    const result=await axios.post("http://localhost:8081/Viewusercart",{uid});
                    setCartview(result.data)
                }
                catch(err){
                console.log(err)
                }
            }
            fetchData2();
                var height = document.body.scrollHeight;
                window.scroll(0 , height);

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
    <button type="button" class="btn btn-info btn-md">
        Products
    </button>
    </Link>
    <Link to="/Adminorder">
    <button type="button" class="btn btn-success btn-md pull-right">
        Edit Orders&nbsp;&nbsp;&nbsp;&nbsp;
    </button>
    </Link>
    <br/><br/>
<div class="container" style={{border:'1px solid gray'}}>
	<br/>
	<h4>Order Details : </h4>
	<hr/>
  <table class="table table-condensed">
    <thead>
      <tr style={{backgroundColor:'orangered'}}>
      <th>Product</th>
      <th>User-ID</th>
      <th>Order-id</th>
        
        <th>Price</th>
        <th>Quantity</th>
		    <th>TotalPrice</th>
        
        <th>Date</th>
        <th>Address</th>
        <th>Order Status</th>
        <th>Update Status</th>
      </tr>
    </thead>
    <tbody>
	{
       cart && cart.map((cart1)=>{
            return(
              <>{ f(cart1.oid,cart1.totalprice)}

      <tr>
       
        <td>
        <Link to={`/Productdetails/${cart1.pid}`}>
        <button  class="btn btn-info btn-xs">
            {cart1.pname}</button>
            
    
            </Link>
            </td>
        <td><button onClick={()=>viewuser(cart1.uid)}  class="btn btn-success btn-xs">
        {cart1.uid}
                                </button>
        </td>
        <td>{cart1.oid}</td>
        <td>{cart1.price}</td>
        <td>{cart1.quantity}</td>
		<td>{cart1.totalprice}</td>
        
        <td>{cart1.dt}</td>
        <td>{cart1.address}</td>
        <td>{cart1.orderstatus}</td>
        <td>
       
                                <button onClick={()=>orderstatus(cart1.oid,cart1.uid,"Order Placed")}  class="btn btn-danger btn-xs">
                                    Order Placed
                                </button><br/>
                    
                                <button  onClick={()=>orderstatus(cart1.oid,cart1.uid,"Out For Delivery")} class="btn btn-info btn-xs" style={{marginTop:'2px'}}>
                                    Out for Delivery
                                </button>
                                <br/>
                   
                                <button onClick={()=>orderstatus(cart1.oid,cart1.uid,"Delivered")}  class="btn btn-success btn-xs" style={{marginTop:'2px'}}>
                                    Delivered
                                </button>
 

        </td>
      </tr></>

	  	)
	})
} 	
{ f("0",0)}
    </tbody>
  </table>



</div>

<br/><br/>
<div class="container" style={{border:'1px solid gray'}}>
	<br/>
	<h4>User Details : </h4>
	<hr/>
  <table class="table table-condensed">
    <thead>
      <tr style={{backgroundColor:'blue',color:'white'}}>        
        <th>User-ID</th>
        <th>Uname</th>
        <th>Mobile</th>
        <th>Email Status</th>
      </tr>
    </thead>
    <tbody>
	{
       cartview && cartview.map((cartview1)=>{
            return(


      <tr>
       
        <td>{cartview1.uid}</td>
        <td>{cartview1.uname}</td>
        <td>{cartview1.mobile}</td>
        <td>{cartview1.email}</td>
      </tr>

	  	)
	})
} 	
    </tbody>
  </table>



</div>


</div>
    
    );
}

export default Adminorder;