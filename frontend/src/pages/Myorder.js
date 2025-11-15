import React,{ useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../style.css"
const Myorder= () =>{
    let userData=localStorage.getItem("userData");
    const [cart, setCart]=useState('')
 
    useEffect(()=>{
        getcart();
      }, [])
    const getcart=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Getmyorder",{userData});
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
      <th>Order-id</th>
        
        <th>Price</th>
        <th>Quantity</th>
		    <th>TotalPrice</th>
        
        <th>Date</th>
        <th>Address</th>
        <th>Order Status</th>
      </tr></>)
          }
        }
        else
        {
          price1=price+price1;
          count++;
        }

        
    }
  return (
    
<div>

<div class="container" style={{border:'1px solid gray'}}>
	<br/>
	<h4>Order Details : </h4>
	<hr/>
  <table class="table table-condensed">
    <thead>
      <tr style={{backgroundColor:'orangered'}}>
      <th>Product</th>
      <th>Order-id</th>
        
        <th>Price</th>
        <th>Quantity</th>
		    <th>TotalPrice</th>
        
        <th>Date</th>
        <th>Address</th>
        <th>Order Status</th>
      </tr>
    </thead>
    <tbody>
	{
       cart && cart.map((cart1)=>{
            return(
              <>{ f(cart1.oid,cart1.totalprice)}
             

      <tr>
       
        <td>{cart1.pname}</td>
        <td>{cart1.oid}</td>
        <td>{cart1.price}</td>
        <td>{cart1.quantity}</td>
		<td>{cart1.totalprice}</td>
        
        <td>{cart1.dt}</td>
        <td>{cart1.address}</td>
        <td>
        <button   class="btn btn-success btn-xs">
          {cart1.orderstatus}</button>
          </td>
      </tr></>

	  	)
	})
} 	
{ f("0",0)}
    </tbody>
  </table>



</div>

</div>
    
    );
}

export default Myorder;