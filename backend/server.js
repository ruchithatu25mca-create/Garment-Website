const express = require('express')
const app = express()
const mysql = require('mysql')
const cors = require('cors')
const multer = require('multer')
const path = require('path')


app.use(cors())
app.use(express.json())
app.use(express.static("./images1"))

const db = mysql.createConnection({
  user: 'root',
  host: 'localhost',
  password: '',
  database: 'ecommerce',
})

//Navnar.js category
app.get("/Category",(req,res)=>{
    db.query("select * from category",(err,result)=>{
      if(err){
        //console.log(err);
      }
      else{
        res.send(result);
        //console.log(result)
      }
    })
  })

//Navnar.js  subcategory
app.post("/Subcategory",(req,res)=>{
    db.query('select * from subcategory where cid=?',
        [req.body.valueid],
        (err, result) => {
          if (err) {
            console.log(err)
          } else {
            res.send(result)
          }
        }
      )
  })


  app.post('/Register', (req, res) => {

    console.log(req.body)
    const uname = req.body.uname
    const email = req.body.email
    const password = req.body.password
    const mobile=req.body.mobile

    const sql="select * from register where email= ?"
    db.query(sql, [req.body.email],
      (err, result) => {
        if (err) {
          console.log(err)
        } 
        if(result.length>0){
          res.send("vm")
        }
        else
        {  
          db.query(
              'INSERT INTO register (uname,email,password,mobile) VALUES (?,?,?,?)',
              [uname,email,password,mobile],
              (err, result) => {
                if (err) {
                  console.log(err)
                } else {
                  res.send('Values Inserted')
                }
              }
            )
        }
      }
    )  
  })
  

    
  app.post('/Login', (req, res) => {
    const sql="select * from register where email= ? and password = ?"
    db.query(sql, [req.body.email,req.body.password],
      (err, result) => {
        if (err) {
          console.log(err)
        } 
        if(result.length>0){
          res.send(result)
        }
        else
        {  
            res.send("Fail")
        }
      }
    )
  })
  

  app.post('/Admin', (req, res) => {
    const sql="select * from admin where uname= ? and password = ?"
    db.query(sql, [req.body.uname,req.body.password],
      (err, result) => {
        if (err) {
          console.log(err)
        } 
        if(result.length>0){
          res.send("Success")
        }
        else
        {  
            res.send("Fail")
        }
      }
    )
  })


  app.post('/Category1', (req, res) => {
    const sql="insert into category (cname) values (?)"
    db.query(sql, [req.body.cname],
      (err, result) => {
        if (err) {
          console.log(err)
        } 
        else
        {  
            res.send("vm")
        }
      }
    )
  })

//image upload admins.js completed project
const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,'images1')
  },
  filename:(req,file,cb)=>{
    cb(null,file.fieldname + "_" + Date.now() + path.extname(file.originalname));
  }
})

const upload=multer({ 
  storage:storage
})

 

app.post('/Subcategory1',upload.single('img1'),(req,res)=>{
  const img1=req.file.filename;
  db.query(
    'INSERT INTO subcategory (cid,sname,img) VALUES (?,?,?)',
    [req.body.cid,req.body.sname,img1],
    (err, result) => {
      if (err) {
        console.log(err)
      } else {
        res.send('Values Inserted')
      }
    }
  )
})


app.get("/Subcategory2",(req,res)=>{
  db.query('select * from subcategory',
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})

  
app.post('/Product',upload.single('img1'),(req,res)=>{
  const img1=req.file.filename;
  db.query(
    'INSERT INTO products (cid,sid,pname,quantity,price,description,dt,recommended,img) VALUES (?,?,?,?,?,?,?,?,?)',
    [req.body.cid,req.body.sid,req.body.pname,req.body.quantity,req.body.price,req.body.description,
      req.body.dt,req.body.recommended,img1],
    (err, result) => {
      if (err) {
        console.log(err)
      } else {
        res.send('Values Inserted')
      }
    }
  )
})



app.get("/Product1",(req,res)=>{
  db.query('select * from products',
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})


app.get("/Product2",(req,res)=>{
  db.query('select * from products where recommended = 1',
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})


app.post("/Productlistdb",(req,res)=>{
  db.query('select * from products where sid=?',
      [req.body.plvaluesid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
          console.log(result)
        }
      }
    )
})

app.post("/Getproducts",(req,res)=>{
  db.query('select * from products where pid=?',
      [req.body.pdpid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})


app.post('/Addreview',(req,res)=>{
  db.query(
    'INSERT INTO rating (uid,pid,uname,comments,rating) VALUES (?,?,?,?,?)',
    [req.body.userData,req.body.pdpid,req.body.uname,req.body.review,req.body.rating],
    (err, result) => {
      if (err) {
        console.log(err)
      } else {
        res.send("Success")
      }
    }
  )
})

app.post("/Getrating",(req,res)=>{
  db.query('select * from rating where pid=?',
      [req.body.pdpid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})


app.post("/Gr",(req,res)=>{
  db.query('select avg(rating) as average from rating where pid=?',
      [req.body.pdpid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})


app.post("/Addcart",(req,res)=>{
  



const sql="select * from cart where uid= ? and pid=?"
    db.query(sql, [req.body.userData,req.body.pdpid],
      (err, result) => {
        if (err) {
          console.log(err)
        } 
        if(result.length>0){
          res.send("vm")
        }
        else
        {  
         
          db.query('INSERT INTO cart (uid,pid) VALUES (?,?)',
          [req.body.userData,req.body.pdpid],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )


        }
      }
    )  
  })


app.post("/Getcartdtls",(req,res)=>{
  db.query('select * from products where pid in( (select pid from cart where uid=?));',
      [req.body.userData],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
})






app.post("/Tdata",(req,res)=>{
  



  const sql="select * from temptable where uid= ? and pid=?"
      db.query(sql, [req.body.userData,req.body.pid],
        (err, result) => {
          if (err) {
            console.log(err)
          } 
          if(result.length>0){
            console.log(result)
            db.query('update temptable set quantity=?,totalprice=? where uid=? and pid=?',
            [req.body.quantity,req.body.totalprice,req.body.userData,req.body.pid],
            (err, result) => {
              if (err) {
                console.log(err)
              } else {
                res.send(result)
              }
            }
          )
          }
          else
          {  
           
            db.query('INSERT INTO temptable (uid,pid,pname,price,quantity,totalprice) VALUES (?,?,?,?,?,?)',
            [req.body.userData,req.body.pid,req.body.pname,req.body.price,req.body.quantity,req.body.totalprice],
            (err, result) => {
              if (err) {
                console.log(err)
              } else {
                res.send(result)
              }
            }
          )
  
  
          }
        }
      )  
    })



    app.post("/Tdata1",(req,res)=>{
      db.query('select * from temptable where uid = ?',
          [req.body.userData],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })







    app.post("/Tdata2",(req,res)=>{
      db.query('select sum(totalprice) as tp,count(pid) as ct from temptable where uid = ?',
          [req.body.userData],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })



    app.post("/Tdata4",(req,res)=>{
      db.query('delete from cart where uid = ? and pid=?',
          [req.body.userData,req.body.pid],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              db.query('delete from temptable where uid = ? and pid=?',
          [req.body.userData,req.body.pid],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              
            }
          }
        )
            }
          }
        )
    })


    app.post('/Cartadd',(req,res)=>{

    
    const date = new Date(); 
  const dd= date.getDate();
  const mm= date.getMonth()+1; 
  const yyyy= date.getFullYear();
    const dt=dd+"/"+mm+"/"+yyyy
    const oid=Date.now()+"-"+req.body.userData;
    const orderstatus="Pending"
      db.query('insert into myorder(uid,pid,pname,price,quantity,totalprice,oid,dt,address,orderstatus) select uid,pid,pname,price,quantity,totalprice,?,?,?,? from temptable',
        [oid,dt,req.body.address,orderstatus],
        (err, result) => {
          if (err) {
            console.log(err)
          } else {
            

            db.query('delete from temptable where uid=?',
            [req.body.userData],
            (err, result) => {
              if (err) {
                console.log(err)
              } else {
                
                db.query('delete from cart where uid=?',
            [req.body.userData],
            (err, result) => {
              if (err) {
                console.log(err)
              } else {
                res.send("Success")
              }
            }
          )


              }
            }
          )


          }
        }
      )
    })


    

    app.post("/Getmyorder",(req,res)=>{
      db.query('select * from myorder where uid = ?',
          [req.body.userData],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })

    app.post("/Editproduct",(req,res)=>{
      db.query('select * from products where pid = ?',
          [req.body.eppid],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })


    app.post("/Editproduct1",(req,res)=>{
      db.query('update products set pname=?,quantity=?,price=?,description=?,recommended=? where pid=?',
          [req.body.pname,req.body.quantity,req.body.price,req.body.description,req.body.recommended,req.body.eppid],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })


    app.post("/Deletequantity",(req,res)=>{
      const qty=0;
      db.query('update products set quantity=? where pid=?',
          [qty,req.body.deletequantity],
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })


    app.post('/Editimage',upload.single('img1'),(req,res)=>{
      const img1=req.file.filename;
      db.query('update products set img=? where pid=?',
      [img1,req.body.eppid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
    })



    app.post("/Getmyorder4",(req,res)=>{
      db.query('select * from myorder',
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })


    app.post('/Orderstatus',(req,res)=>{
      db.query('update myorder set orderstatus=? where oid=? and uid=?',
      [req.body.status,req.body.oid,req.body.uid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
    })

    app.post('/Updatequantity',(req,res)=>{
      db.query('update products set quantity=quantity-? where pid=?',
      [req.body.quantity,req.body.pid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
    })




    app.post('/Viewuser',(req,res)=>{
      db.query('select * from register',
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
          console.log(result)
        }
      }
    )
    })



    app.post('/Viewusercart',(req,res)=>{
      db.query('select * from register where uid=?',
      [req.body.uid],
      (err, result) => {
        if (err) {
          console.log(err)
        } else {
          res.send(result)
        }
      }
    )
    })


    app.post("/Deletetemptable1",(req,res)=>{
      db.query('delete from temptable',
          (err, result) => {
            if (err) {
              console.log(err)
            } else {
              res.send(result)
            }
          }
        )
    })



app.listen(8081, () => {
  console.log('your server is running')
})