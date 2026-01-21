import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./ProductSlice.js"
import userSlice from "./UserSlice.js"
const store = configureStore({
    reducer:{
     productSlice,
     userSlice
    }
})
export default store