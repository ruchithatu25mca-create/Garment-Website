import React,{ useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../style.css"
const Cart = () =>{
    
    
    const [address, setAddress]=useState('');
    const navigate=useNavigate();
    function handleSubmit(event){
        event.preventDefault();

        if(address===""){
            alert("Empty field");
        }
        else{
            checkoutc();
            alert("please wait....")
            setTimeout(function(){
                axios.post('http://localhost:8081/Cartadd',{address,userData})
                .then(res=>{
                    if(res.data==="Fail")
                    {
                        alert("something went wrong") 
                    }
                    else{
                    alert("Your order has been placed successfully")
                    navigate('/Myorder')
                    }
                })
                .catch(err=>console.log(err));
            }, 1000);
            
        }
        
    }





    const [ctdata1, setctdata1]=useState('')
    function checkoutc()
    {

        const tdata1c=async()=>{
            try{
                const result=await axios.post("http://localhost:8081/Tdata1",{userData});
                setctdata1(result.data)
            }
            catch(err){
               console.log(err)
            }
        }
        tdata1c();

    }









    let userData=localStorage.getItem("userData");

    const [tdata1, settdata1]=useState('')
    function checkout()
    {

        const tdata1=async()=>{
            try{
                const result=await axios.post("http://localhost:8081/Tdata1",{userData});
                settdata1(result.data)
                checkout1();
            }
            catch(err){
               console.log(err)
            }
        }
        tdata1();

    }


    const [tdata2, settdata2]=useState('')
    function checkout1()
    {
        const tdata2=async()=>{
            try{
                const result=await axios.post("http://localhost:8081/Tdata2",{userData});
                settdata2(result.data)
            }
            catch(err){
               console.log(err)
            }
        }
        tdata2();

    }



    function tempdelete(pid)
    {
        const tdata4=async()=>{
            try{
                const result=await axios.post("http://localhost:8081/Tdata4",{userData,pid});
            }
            catch(err){
               console.log(err)
            }
        }
        tdata4();
        getcart();
        checkout();
        deletetemptable1();

    }


    function f1(pid,quantity)
    {
      const updatequantity=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Updatequantity",{pid,quantity});
            //aver=result.data[0].average;
            //alert(aver)
        }
        catch(err){
           console.log(err)
        }
    }
    updatequantity();
    }



    const [tdata, settdata]=useState('')
function temptable(pid,pname,quantity1,price)
{
    var quantity=1;
    function gqty()
    {
        quantity=prompt("Quantity : ");
        if(!(quantity<=quantity1 && quantity!=0))
        {
            alert("available quantity : "+quantity1);
            gqty();
        }
    }
    gqty();
    var totalprice=quantity*price;
    const tdata=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Tdata",{userData,pid,pname,price,quantity,totalprice});
            settdata(result.data)
            
            alert("updaded")
            checkout();
        }
        catch(err){
           console.log(err)
        }
    }
    tdata();
}



    const [cart, setCart]=useState('')
 
    useEffect(()=>{
        getcart();
        checkout();
        deletetemptable1();
      }, [])
    const getcart=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Getcartdtls",{userData});
            setCart(result.data)
            //aver=result.data[0].average;
            //alert(aver)
        }
        catch(err){
           console.log(err)
        }
    }


    const deletetemptable1=async()=>{
        try{
            const result=await axios.post("http://localhost:8081/Deletetemptable1");
            //setCart(result.data)
            //aver=result.data[0].average;
            //alert(aver)
        }
        catch(err){
           console.log(err)
        }
    }
 
  return (
    
<div>

<section id="cart_items">
        <div class="container">
            
            <div class="table-responsive cart_info">
                <table class="table table-condensed">
                    <thead>
                        <tr class="cart_menu">
                            <td class="image">Item</td>
                            <td class="description">Name</td>
                            <td class="price">Price</td>
                            <td class="total">Update</td>
                            <td class="description">Delete</td>
                        </tr>
                    </thead>
                    <tbody>
                    {
       cart && cart.map((cart1)=>{
            return(



            
                

                        <tr>
                            <td class="cart_description">
                            <img style={{width:'80px'}}  src={'http://localhost:8081/'+cart1.img} alt="...."/>
            </td>
                            <td class="cart_description">
                                <p>{cart1.pname}</p>
                            </td>
                            <td class="cart_description">
                                <p>{cart1.price}</p>
                            </td>
                            
    

                            {(() => {
        if (cart1.quantity == 0) {
          return (
            <>
            <br/>
            <span class="cart_description" style={{color:'orangered'}}>Out of Stock</span>
            </>
          )
        } 
        else {
          return (
            <td class="cart_description">
                <button class="btn btn-success"
                 onClick={()=>temptable(cart1.pid,cart1.pname,cart1.quantity,cart1.price)}>
                    Add to checkout
                 </button>
                                    </td>
          )
        }
      })()}

                        <td>
                        <button class="btn btn-danger"
                 onClick={()=>tempdelete(cart1.pid)}>
                    <i class="fa fa-times"></i> Delete
                 </button>
                    
                        </td>   
                            
                        </tr>
               
                  
                    )
                })
            
            
            }   
            {/*<tr>
                <td  colspan={5}>
                <button class="btn btn-success pull-right" style={{marginTop:'10px'}}
                 onClick={()=>checkout()}>
                    Proceed to Check Out
                 </button>
                 </td>
        </tr>*/}
                        
                    </tbody>
                </table>
            </div>
        </div>
    </section> 


<br/>

    <div class="container" style={{border:'1px solid gray'}}>
    <br/>
    <h4>Checkout Details : </h4>
    <hr/>
  <table class="table table-condensed">
    <thead>
      <tr>
        <th>Product</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>TotalPrice</th>
      </tr>
    </thead>
    <tbody>
    {
       tdata1 && tdata1.map((tdata2)=>{
            return(


      <tr>
        <td>{tdata2.pname}</td>
        <td>{tdata2.price}</td>
        <td>{tdata2.quantity}</td>
        <td>{tdata2.totalprice}</td>
      </tr>
        )
    })
}   
{
       tdata2 && tdata2.map((tdata4)=>{
            return(
<>
<tr>
    <td colspan={4}>
        <div class="pull-right">
        No.of items : {tdata4.ct}<br/>
        Total Amount : {tdata4.tp} Rs
        </div>
    </td>
</tr>

</>
        )
    })
} 
    </tbody>
  </table>



</div>
<br/>
<div class="container" style={{border:'1px solid gray'}}>
<br/>
<p><b>Shipping Address</b></p>
    <form onSubmit={handleSubmit}>
        <span>
        <textarea rows={10} name="address" 
        onChange={e=>setAddress(e.target.value)}></textarea>
        <br/><br/>
        Payment Type : Cash on Delivery<br/><br/>
         <button  class="btn btn-info pull-right">
                    Checkout
                  </button>

                    </span>
                                        
               </form><br/><br/>
              
    </div>



    {
       ctdata1 && ctdata1.map((ctdata2)=>{
            return(
                f1(ctdata2.pid,ctdata2.quantity)
                )
            })
        } 
           
</div>
    
    );
}

export default Cart;