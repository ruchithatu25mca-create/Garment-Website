import React,{ useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import "../style.css"

const Register = () =>{
    const [uname, setUname]=useState('')
    const [email, setEmail]=useState('')
    const [password, setPassword]=useState('')
    const [cpassword, setCpassword]=useState('')
    const [mobile, setMobile]=useState('')

      
  const navigate=useNavigate();
  function handleSubmit(event){
      event.preventDefault();
  
      
      if(uname==="" || email==="" || password==="" || mobile==="")
      {
          alert("Empty Field")
      }
      else if(password!==cpassword)
      {
          alert("Password Missmatch")
      }  
      else
      {


        
      var expr = /^(91)?[6-9][0-9]{9}$/;
      if (!expr.test(mobile)) {
        alert("Invalid mobile number");

        
      }
      else{

        axios.post('http://localhost:8081/Register',{uname,email,password,mobile})
        .then(res=>{
            if(res.data==="vm")
            {
                alert("Mail-Id already taken")
            }
            else{
                alert("Successfully Registered")
                navigate(-1)
            }
        })
        .catch(err=>console.log(err));
        
      }


         
      }    
  }

    return (
        <div>
      


<div class="container shadow">
            <form class="form-horizontal" onSubmit={handleSubmit}>
                <h2>Registration Form</h2><hr/><br/>

                <div class="form-group" >
                    <label for="firstName" class="col-sm-2 control-label">Name</label>
                    <div class="col-sm-8">
                        <input type="text" id="firstName" placeholder="Name" class="form-control" 
                        name="uname" onChange={e=>setUname(e.target.value)} autofocus/>
                    </div>
                </div>
                <div class="form-group">
                    <label for="email" class="col-sm-2 control-label">Email</label>
                    <div class="col-sm-8">
                        <input type="email" id="email" placeholder="Email"
                        name="email" onChange={e=>setEmail(e.target.value)} class="form-control"/>
                    </div>
                </div>
                <div class="form-group">
                    <label for="mobile" class="col-sm-2 control-label">Mobile</label>
                    <div class="col-sm-8">
                        <input type="number" id="mobile" 
                        name="mobile" onChange={e=>setMobile(e.target.value)} placeholder="10 digit mobile number" class="form-control" autofocus/>
                    </div>
                </div>
                <div class="form-group">
                    <label for="password" class="col-sm-2 control-label">Password</label>
                    <div class="col-sm-8">
                        <input type="password" id="password" 
                        name="password" onChange={e=>setPassword(e.target.value)} placeholder="Password" class="form-control"/>
                    </div>
                </div>
                <div class="form-group">
                    <label for="cpassword" class="col-sm-2 control-label">Confirm Password</label>
                    <div class="col-sm-8">
                        <input type="password" id="cpassword" 
                        name="cpassword" onChange={e=>setCpassword(e.target.value)} placeholder="password" class="form-control" autofocus/>
                    </div>
                </div>
                             
                 
                <div class="form-group">
                    <div class="col-sm-2 col-sm-offset-8">
                        <button  class="btn btn-primary btn-block">Register</button>
                    </div>
                </div>
            </form> 
        </div> 
        </div>
    );
}
export default Register;