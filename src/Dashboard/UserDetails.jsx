import React, { useContext } from 'react'
import { MdOutlineMail } from "react-icons/md";
import { useSelector } from 'react-redux';
const UserDetails = () => {
    
    const {user:{name,age,email,address,contact,image}} =
     useSelector((state)=>state.userSlice)
  return (
    <>
     <div className="row g-0 border rounded overflow-hidden align-items-center flex-md-row mb-4 shadow-sm h-md-250 position-relative">
         <div className="col-8 p-4 d-flex flex-column position-static"> 
            <strong className="d-inline-block mb-2 text-primary-emphasis">
        <MdOutlineMail/>:{email}
      </strong> 
      <h5 className="mb-0"> Name : {name} </h5>
       <div className="mb-1 text-body-secondary">Age:{age}</div>
        <p className="card-text mb-auto overflow-hidden" style={{height:"10vh"}}>
        Address:{address}
        </p> 
        <a
         href={`https://wa.me/${contact.split("x")[0]}`}
         target='_blank'
         className='icon-link gap-1 icon-link-hover stretched-link'
        >
         {contact.split("x")[0]}
        </a>
         </div> 
         <div className="col-4  d-flex "> 
         <img src={image} alt=""  className="bd-placeholder-img img-fluid p-2"
          style={{height:"250px",backgroundSize:"contain"}}/>
         </div>
      </div>
    </>
  )
}

export default UserDetails