import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
//Add user in api function
export const addUser = createAsyncThunk("addUser",async(user)=>{
 let res = await axios.post("https://694bb97726e870772068f362.mockapi.io/Users",user)
 return(res.data)
})

//get All user from Api Funtion
export const getAllUser = createAsyncThunk("getAllUser",async()=>{
    let res = await axios.get("https://694bb97726e870772068f362.mockapi.io/Users"

    )
    return(res.data)
})

//Delete user from Api fun
export const deleteUser=createAsyncThunk("deleteUser",async(id)=>{
    let res = await axios.delete(`https://694bb97726e870772068f362.mockapi.io/Users/${id}`)
    return id
})

//Get single data from Api function
export const getSingleUser=createAsyncThunk("getSingleUser",async(id)=>{
    let res = await axios.get(`https://694bb97726e870772068f362.mockapi.io/Users/${id}`)
    return res.data
})

//edit user from Api function
export const editUser=createAsyncThunk("editUser",async(user)=>{
    let res = await axios.put(`https://694bb97726e870772068f362.mockapi.io/Users/${user.id}`,user)
    return res.data
})
const userSlice = createSlice({
    name:"userSlice",
    initialState:{
        userList:[],
        user:{
            name:"",
            email:"",
            age:"",
            address:"",
            contact:"",
            password:"",
            image:""
        },
        emptyUser:{
            name:"",
            email:"",
            age:"",
            address:"",
            contact:"",
            password:"",
            image:""
        },
        show:false,
        checkFormType:"Add"
    },
    reducers:{
     handleFormInp:(state,action)=>{
        state.user={...state.user,...action.payload}
        
     },
     handleFormOpen:(state,action)=>{
        state.user=state.emptyUser
        state.show=action.payload.show
        state.checkFormType=action.payload.formType
     },
     
    },
    extraReducers:(builder)=>{
      builder.addCase(getAllUser.fulfilled,(state,action)=>{
        state.userList=[...state.userList,...action.payload]
      }).addCase(addUser.fulfilled,(state,action)=>{
        state.userList=[...state.userList,action.payload]
      }).addCase(deleteUser.fulfilled,(state,action)=>{
       state.userList= state.userList.filter((elm)=>elm.id!=action.payload)
      }).addCase(getSingleUser.fulfilled,(state,action)=>{
        state.user= action.payload
      }).addCase(editUser.fulfilled,(state,action)=>{
        let index = state.userList.findIndex((elm)=>elm.id == action.payload.id)
        state.userList[index] = action.payload
      })
    }
})
export const {handleFormInp,handleFormOpen} = userSlice.actions
export default userSlice.reducer