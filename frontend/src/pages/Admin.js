import React,{ useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../style.css"
const Admin = () =>{

    const [uname, setUname]=useState('')
    const [password, setPassword]=useState('')

   
  const navigate=useNavigate();
function handleSubmit(event){
    event.preventDefault();
    
        axios.post('http://localhost:8081/Admin',{uname,password})
        .then(res=>{
            if(res.data==="Success")
            {
                localStorage.setItem("adminData","1")
            alert("Welcome, Admin")
            navigate('/Addcategory')
            window.location.reload(false);
            }
            else{
                alert("Invalid Username or Password")
            }
        })
        .catch(err=>console.log(err));
}

  return (
    
    <div class="container shadow">
    <form class="form-horizontal" onSubmit={handleSubmit}>
        <h2>Admin Login</h2><hr/><br/>

        <div class="form-group">
            <label for="email" class="col-sm-2 control-label">Email</label>
            <div class="col-sm-8">
                <input type="text" id="email" placeholder="User Name"
                name="uname" onChange={e=>setUname(e.target.value)} class="form-control"/>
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
            <div class="col-sm-2 col-sm-offset-8">
                <button  class="btn btn-primary btn-block">Login</button>
            </div>
        </div>
    </form> 
</div>
    
    );
}

export default Admin;