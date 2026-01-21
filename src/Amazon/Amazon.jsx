import React ,{useContext, useEffect, useState} from 'react'
import Product from './Product'
import NotFound from '../Amazon/NotFound'
import axios from 'axios'
import { LuLoader } from "react-icons/lu";
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts } from '../Utility/ProductSlice';
// https://fakestoreapi.com/products

const Amazon = () => {

  const dispatch =  useDispatch()
  const {productList,isLoading} = useSelector((state)=>state.productSlice)
  
  useEffect(()=>{
    dispatch(getAllProducts())
   
  },[])
  return (
    <div className='container'>
      
    
        <div className="row">
         {
         isLoading==true?(
        //  <NotFound/>
        <div className='d-flex justify-content-center align-items-center' style={{height:"90vh"}}>

          <LuLoader/>
        </div>
        ):
         
          isLoading == false && productList.length === 0  ?(<NotFound />)
          :(
            productList.map((elm,ind) =>
          <Product elm={elm} key={ind} />
         )
          
         )}            
        </div>
    </div>
  )
}

export default Amazon