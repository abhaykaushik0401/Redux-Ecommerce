import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { handleInp,handleSearch } from '../Utility/ProductSlice'
import { Button } from 'react-bootstrap'
import { getSingleUser, handleFormOpen } from '../Utility/UserSlice'
const Navbar = () => {
  const dispatch = useDispatch()
  const {inpVal} = useSelector((state)=>state.productSlice)
  const handleProfile = ()=>{
   
    dispatch(handleFormOpen({show:true,formType:"Profile"}))
  }
  return (
    <>
        <nav className="navbar navbar-expand-lg bg-danger " data-bs-theme="dark">
  <div className="container-fluid ">
    <Link className="navbar-brand" to="/">Navbar</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
     data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
      aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard">Dashboard</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="#">Action</Link></li>
            <li><Link className="dropdown-item" to="#">Another action</Link></li>
            <li><hr className="dropdown-divider"/></li>
            <li><Link className="dropdown-item" to="#">Something else here</Link></li>
          </ul>
        </li>
        
      </ul>
      <div className='text-center my-2 mx-2'>
                <Button variant="success"
                 onClick={()=>dispatch(handleProfile())}
                 >
                 Profile
               </Button>
              </div>
      <div className='text-center my-2 mx-3'>
                <Button variant="warning"
                 onClick = {()=>dispatch(handleFormOpen({show:true,formType:"Add"}))}
                 >
                 SignIn
               </Button>
              </div>
      <form className="d-flex" role="search">
        <input className="form-control me-2 bg-white text-dark" type="search"
         placeholder="Search" aria-label="Search"
         value={inpVal} onChange={(e)=>dispatch(handleInp(e.target.value))}/>
        <button className="btn btn-outline-warning " type="button" onClick={()=>dispatch(handleSearch())}>Search</button>
      </form>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar