import React, { createContext, useReducer } from 'react'
import axios from 'axios'
// https://694bb97726e870772068f362.mockapi.io/Users
// https://mockapi.io/projects/694bb97726e870772068f363/Users

export const DataProvider = createContext()

const initialState = {
  userList: [],
  allproductList: [],
  searchInpVal: "",
  user: {
    name: "",
    age: "",
    email: "",
    address: "",
    contact: "",
    image: ""
  },
  emptyUser: {
    name: "",
    age: "",
    email: "",
    address: "",
    contact: "",
    image: ""
  },
  productList: [],
  isLoading: true,
  checkFormType: "SignUp",
  show: false
}

//Add user in Api function
const addUser = async (user) => {
  await axios.post(` https://694bb97726e870772068f362.mockapi.io/Users `, user)
  getUsers()
}

const reducerFun = (state, action) => {
  let updatedState = state
  if (action.type == "getUsers") {
    updatedState = { ...state, userList: action.payload, alluserList: action.payload }

  }
  // else if(action.type=="handleShow"){
  //   updatedState = {...state,show:action.payload}
  // }
  else if (action.type == "getAllProducts") {
    updatedState = { ...state, productList: action.payload, allproductList: action.payload, isLoading: false }
  }
  else if (action.type == "model") {
    updatedState = { ...state, show: action.payload.show, checkFormType: action.payload.checkForm }
  }
  else if (action.type == "formInp") {
    updatedState = { ...state, user: { ...state.user, ...action.payload } }
  }
  else if (action.type == "clearform") {
    updatedState = { ...state, user: action.payload }
  }
  else if (action.type == "searchInp") {
    updatedState = { ...state, searchInpVal: action.payload }
  }
  else if (action.type == "searchBtn") {
    let afterFilter = state.allproductList.filter((elm) =>
      elm.title.toLowerCase().includes(state.searchInpVal.toLowerCase()))
    updatedState = { ...state, searchInpVal: "", allproductList: afterFilter, isLoading: false }
  }
  else if (action.type == "SingleData") {
    updatedState = { ...state, user: action.payload }
  }

  return updatedState
}
const ActionFile = ({ children }) => {
  const [state, dispatch] = useReducer(reducerFun, initialState)
  const getProduct = async () => {
    let res = await axios.get("https://fakestoreapi.com/products")
    dispatch({ type: "getAllProducts", payload: res.data })
  }
  const getUsers = async () => {
    let data = await axios.get("https://694bb97726e870772068f362.mockapi.io/Users")
    dispatch({ type: "getUsers", payload: data.data })
  }
  const handleFormOpen = (openFormObj) => {
    dispatch({ type: "clearform", payload: state.emptyUser })
    dispatch({ type: "model", payload: openFormObj })
  }
  const handleFormInp = (obj) => {
    dispatch({ type: "formInp", payload: obj })
  }


  //Delete User by Api fun
  const deleteUser = async (id) => {
    await axios.delete(`https://694bb97726e870772068f362.mockapi.io/Users/${id}`)
    getUsers()
  }

  // Get single data by Api function
  const getSingleData = async (id) => {
    let singleData = await axios.get(`https://694bb97726e870772068f362.mockapi.io/Users/${id}`)
    dispatch({ type: "SingleData", payload: singleData.data })
  }

  // Edit user by Api function
  const editUser = async (user) => {
    await axios.put(`https://694bb97726e870772068f362.mockapi.io/Users/${user.id}`, user)
    getUsers()
  }
  const handleDelete = (id) => {
    deleteUser(id)
  }

  const handleSearchInput = (val) => {
    dispatch({ type: "searchInp", payload: val })
  }
  const handleSearch = () => {
    dispatch({ type: "searchBtn", payload: "" })

  }
  const handleEditBtn = (id) => {
    handleFormOpen({ show: true, checkForm: "Edit" })
    getSingleData(id)
  }

  const handleModelBtn = (user) => {
    if (state.checkFormType == "SignUp") {
      addUser(user)

    }
    else if (state.checkFormType == "Edit") {
      editUser(user)

    }
    handleFormOpen({ show: false, checkForm: "" })

  }

  const handleReadBtn = (id) => {
    handleFormOpen({ show: true, checkForm: "Read" })
    getSingleData(id)
  }

  return (
    <DataProvider value={{
      state, dispatch, getUsers, handleFormOpen, handleFormInp,
      handleDelete, handleSearchInput, handleSearch, getProduct, getSingleData, handleEditBtn, handleModelBtn, handleReadBtn
    }}>
      {children}
    </DataProvider>
  )
}

export default ActionFile