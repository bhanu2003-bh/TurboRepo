import {Route,Routes,BrowserRouter,Link,useNavigate,Outlet}  from 'react-router-dom'
import { useEffect } from 'react';

function App() {

  return (
    <div>
     <BrowserRouter>
       <Routes>
          <Route path='/' element={<Layout/>}>
           <Route path='/Bhanu' element={<Bhanu/>}></Route>
           <Route path="/Vicky" element={<Vicky/>}></Route>
           <Route path="/home" element={<Home/>}></Route>
           <Route path='*' element={<Sorry/>}></Route>
           </Route>
       </Routes>
     </BrowserRouter>
    </div>
  )
}


function Layout(){


  return(
<div>
  <Header></Header>
   <Outlet></Outlet>
   <Footer></Footer>
</div>
  );
}


function Header(){
  return(
<div>
      <Link to="/home">Home Page</Link> | 
     <Link to="/Bhanu"> Bhanu Page</Link> | 
     <Link to="/Vicky">Vicky Page</Link> | 
</div>
  );
}

function Footer(){
  return(
<div>
  Contact Number - 7297929447 | Name - Bhanu Pratap Sharma | Address - 402,4-floor,Orante Pg
</div>

  );
}


function Sorry(){
  return (
  <div>
    Sorry No Page Get Loaded
  </div>
  );
}

function Bhanu(){

  return(
   <div>
    <h1>Hello Bhanu This side</h1>
   </div>
  );
}


function Vicky(){
 const navigate = useNavigate();

useEffect(()=>{
setTimeout(()=>{
  console.log("10 sec goes...");
navigate('/home');
},10000);
},[])

  return(
   <div>
    <h1>Hello Vicky This side</h1>
   </div>
  );
}

function Home(){

  return(
   <div>
    <h1>Home Page Loaded</h1>
   </div>
  );
}
export default App
