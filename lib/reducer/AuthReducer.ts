import { RegisterValues } from "@/components/auth/RegisterForm";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "../services/axiosSevice";
import { LoginCredentials } from "@/components/auth/LoginForm";
import Cookies from "js-cookie"

export enum UserRole {
  ADMIN= "admin",
  CUSTOMER="customer",
  SELLER="seller"
}
export enum GeneralStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
}
export type AddressType = {
  type: string;
  province: string;
  district: string;
  localDevCom: string;
  ward: number;
  tole: string;
  houseNo: string;
  address: string;
  lat: number;
  long: number;
};

export type ImageType = {
  mimetype: string;
  location: string;
  filename: string;
  size: number;
  url: string;
};
export type UserDetail = {
   _id?: string;
  name: string;
  email: string;
  role: UserRole;
  address?: AddressType;
  image?: ImageType;
  status?: GeneralStatus;
  phone?: string | null;
  isFirstLogin?: boolean;
};

// async redux 
export const registerUser = createAsyncThunk("auth/registerUser", async (payload: RegisterValues) => {
  const response = await axiosClient.post("/auth/register", payload, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  })
  return response.data
});

// asyn 
export const userLogin = createAsyncThunk("auth/userLogin", async(payload: LoginCredentials) => {
  const response = await axiosClient.post("/auth/login", payload) as {data: {result: {authToken: string, refreshToken: string}}}
  Cookies.set("accessToken", response.data.result.authToken, {expires: 1/8, secure: true, sameSite: "lax"})
  Cookies.set("refreshToken", response.data.result.refreshToken, {expires: 1, secure: true, sameSite: "lax"})
  return response.data
})

export const getLoggedInUser = createAsyncThunk("auth/getLoggedInUser", async() => {
  const response = await axiosClient.get("/auth/me", {
    headers: {
      "Authorization": "Bearer "+Cookies.get("accessToken")
    }
  }) as {data: {result: UserDetail}}
  return response.data.result
})
type InitialUserState = {
  loggedInUser: null | UserDetail
}

const initialState: InitialUserState = {
  loggedInUser: null
}


const AuthSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    // actions - functions to manipulate the initial states of this reducer
    getHello(){
      // can have only  2 parameters (state, action: {type: string, payload: any})
      console.log("hello")
      // can not be async method 
    }
  },
  extraReducers(builder){
    builder.addCase(getLoggedInUser.fulfilled, (state, action) => {
      state.loggedInUser = action.payload
    })
    builder.addCase(getLoggedInUser.rejected, (state) => {
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken")
      state.loggedInUser = null;
    });
  }
})

export const {getHello} = AuthSlice.actions;

export default AuthSlice.reducer