import React,{ useState } from 'react';
import {  Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import "../style.css"

const Login = () =>{
    const [email, setEmail]=useState('')
    const [password, setPassword]=useState('')

   
  const navigate=useNavigate();
function handleSubmit(event){
    event.preventDefault();
    
        axios.post('http://localhost:8081/Login',{email,password})
        .then(res=>{
            if(res.data==="Fail")
            {
                alert("Invalid Username or Password") 
            }
            else{
            //console.log(res.data[0].uid)
            localStorage.setItem("userData",res.data[0].uid)
            alert("Welcome "+res.data[0].uname)
            navigate('/')
            window.location.reload(false);
            }
        })
        .catch(err=>console.log(err));
    
}
    return (
        <div class="container shadow">
            <form class="form-horizontal" onSubmit={handleSubmit}>
                <h2>Login</h2><hr/><br/>

                <div class="form-group">
                    <label for="email" class="col-sm-2 control-label">Email</label>
                    <div class="col-sm-8">
                        <input type="email" id="email" placeholder="Email"
                        name="email" onChange={e=>setEmail(e.target.value)} class="form-control"/>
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
                    <label for="cpassword" class="col-sm-2 control-label"></label>
                    <div class="col-sm-8" style={{color:'blue'}}>
                        <p><b>Don't have an account?<br/>
                        <Link to="/Register"><i class="fa fa-user"> </i> Sign Up </Link>
                        </b></p> 
                    </div>
                </div>
                             
                 
                <div class="form-group">
                    <div class="col-sm-2 col-sm-offset-8">
                        <button  class="btn btn-primary btn-block">Login</button>
                    </div>
                </div>
            </form> 
        </div> 
    );
}
export default Login;