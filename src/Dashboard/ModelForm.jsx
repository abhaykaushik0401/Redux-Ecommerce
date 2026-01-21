import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import UserDetails from '../Dashboard/UserDetails';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, editUser, handleFormInp,handleFormOpen } from '../Utility/UserSlice.js';
const ModelForm = () => {
    const dispatch = useDispatch()
    
    const {user,checkFormType,show} = useSelector((state)=>state.userSlice)
    const {name,age,email,address,image,contact,password} = user
    const handleModelBtn=(user)=>{
      if(checkFormType=="Add"){
        dispatch(addUser(user))
      }else if(checkFormType=="Edit"){
        dispatch(editUser(user))
      }
      dispatch(handleFormOpen({show:false,formType:""}))
    }
  return (
    <>
       
      <Modal show={show} 
      onHide={()=>dispatch(handleFormOpen({show:false,formType:""}))}
      >
        <Modal.Header closeButton>
          <Modal.Title>{checkFormType} Form</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            {checkFormType == "Read"? <UserDetails/>:<form action="">
              <div className="form-floating mb-3">
              <input type="text" className="form-control" id="floatingInputName" placeholder="name@example.com"
               name='name' value={name} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputName">Name</label>
              </div>
               <div className="form-floating mb-3">
              <input type="email" className="form-control" id="floatingInputEmail" placeholder="name@example.com"
               name='email' value={email} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputEmail">Email</label>
              </div>
               <div className="form-floating mb-3">
              <input type="number" className="form-control" id="floatingInputAge" placeholder="name@example.com" 
              name='age' value={age} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputAge">Age</label>
              </div>
               <div className="form-floating mb-3">
              <input type="text" className="form-control" id="floatingInputAddress" placeholder="name@example.com"
               name='address' value={address} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputAddress">Address</label>
              </div>
               <div className="form-floating mb-3">
              <input type="text" className="form-control" id="floatingInputImage" placeholder="name@example.com"
               name='image' value={image} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputImage">Image</label>
              </div>
              <div className="form-floating mb-3">
              <input type="text" className="form-control" id="floatingInputContact" placeholder="name@example.com"
               name='contact' value={contact} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputContact">Contact</label>
              </div>
              {checkFormType=="Add" && (<div className="form-floating mb-3">
              <input type="text" className="form-control" id="floatingInputPassword" placeholder="name@example.com"
               name='password' value={password} onChange={(e)=>
                dispatch(handleFormInp({[e.target.name]:e.target.value}))
               }/>
              <label htmlFor="floatingInputPassword">Password</label>
              </div>)}
              <div className='text-center my-2'>
                <Button variant="warning"
                 onClick = {()=>
                  handleModelBtn(user)
                 }
                 >
                 { checkFormType}
               </Button>
              </div>
            </form>}
          </div>
        </Modal.Body>
        
      </Modal>
    </>
  )
}

export default ModelForm