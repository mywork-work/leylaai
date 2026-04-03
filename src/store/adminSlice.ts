"use client";

import { apiInstance, apiInstanceFetch } from "@/utils/ApiInstance";
import { jwtDecode } from "jwt-decode";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { setToast } from "@/utils/toastServices";
import { SetDevKey, setToken } from "@/utils/setAuthAxios";
import { key } from "@/utils/config";
import axios from "axios";
import { DangerRight } from "@/api/toastServices";
import CryptoJS from "crypto-js";
import { signOut } from "firebase/auth";
import { auth } from "@/component/lib/firebaseConfig";

interface UserState {
  isAuth: boolean;
  admin: any;
  countryData: any[];
  isLoading: boolean;
  isInitialized: boolean;
}

// Check initial auth state from sessionStorage
const getInitialAuthState = () => {
  if (typeof window === "undefined") {
    return {
      isAuth: false,
      admin: {},
      countryData: [],
      isLoading: false,
      isInitialized: false
    };
  }
  
  const token = sessionStorage.getItem("token");
  const isAuth = sessionStorage.getItem("isAuth");
  
  return {
    isAuth: !!(token && isAuth === "true"),
    admin: JSON.parse(sessionStorage.getItem("admin_") || "{}"),
    countryData: [],
    isLoading: false,
    isInitialized: true
  };
};

const initialState: UserState = getInitialAuthState();

interface AllUsersPayload {
  adminId: string;
  start?: number;
  limit?: number;
  startDate?: string;
  data: any;
  endDate?: string;
  payload?: any;
  type?: string;
}

export const signUpAdmin = createAsyncThunk(
  "admin/admin/registerAdmin",
  async (payload: any) => {
    try {  
      return apiInstanceFetch.post("api/admin/admin/registerAdmin", payload);
    } catch (error) {
      throw error;
    }
  }
);

export const login = createAsyncThunk(
  "api/admin/admin/validateAdminLogin",
  async (payload: any) => {
    const token = typeof window !== "undefined" && sessionStorage.getItem("token");
    const uid = typeof window !== "undefined" && sessionStorage.getItem("uid");
    
    return apiInstanceFetch.post("api/admin/admin/validateAdminLogin", payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "x-admin-uid": uid ? uid : "",
      },
    });
  }
);

export const sendEmailandForgotPassword = createAsyncThunk(
  "api/admin/admin/sendPasswordResetRequest",
  async (email: any) => {
    return axios.post(`api/admin/admin/sendPasswordResetRequest?email=${email}`);
  }
);

export const adminProfileGet = createAsyncThunk(
  "api/admin/admin/retrieveAdminProfile",
  async (payload: AllUsersPayload | undefined) => {
    const token = typeof window !== "undefined" && sessionStorage.getItem("token");
    const uid = typeof window !== "undefined" && sessionStorage.getItem("uid");
    
    return axios.get(`api/admin/admin/retrieveAdminProfile`, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "x-admin-uid": uid ? uid : "",
      },
    });
  }
);

export const adminProfileUpdate: any = createAsyncThunk(
  "api/admin/admin/modifyAdminProfile",
  async (payload: AllUsersPayload | undefined) => {
    const token = typeof window !== "undefined" && sessionStorage.getItem("token");
    const uid = typeof window !== "undefined" && sessionStorage.getItem("uid");
    
    return axios.patch(`api/admin/admin/modifyAdminProfile`, payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "x-admin-uid": uid ? uid : "",
      },
    });
  }
);

export const updateAdminPassword: any = createAsyncThunk(
  "api/admin/admin/modifyPassword",
  async (payload: AllUsersPayload | undefined) => {
    const token = typeof window !== "undefined" && sessionStorage.getItem("token");
    const uid = typeof window !== "undefined" && sessionStorage.getItem("uid");
    
    return axios.patch(`api/admin/admin/modifyPassword`, payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "x-admin-uid": uid ? uid : "",
      },
    });
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    logoutApi: (state) => {
      // Clear session storage
      if (typeof window !== "undefined") {
        sessionStorage.clear();
        localStorage.removeItem("dialog");
      }
      
      // Reset state
      state.admin = {};
      state.isAuth = false;
      state.isLoading = false;
      
      // Sign out from Firebase
      if (auth) {
        signOut(auth).catch((error) => {
          console.error("Firebase sign out error:", error);
        });
      }
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setAuth: (state, action) => {
      state.isAuth = action.payload;
      if (typeof window !== "undefined") {
        if (action.payload) {
          sessionStorage.setItem("isAuth", "true");
        } else {
          sessionStorage.removeItem("isAuth");
        }
      }
    },
    initializeAuth: (state) => {
      if (typeof window !== "undefined") {
        const token = sessionStorage.getItem("token");
        const isAuth = sessionStorage.getItem("isAuth");
        state.isAuth = !!(token && isAuth === "true");
      }
      state.isInitialized = true;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(
      signUpAdmin.pending,
      (state) => {
        state.isLoading = true;
      }
    );

    builder.addCase(
      signUpAdmin.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        if (action.payload.status) {
          setToast("success", "Admin Sign Up Successfully");
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        } else {
          setToast("error", action.payload.message);
        }
      }
    );
    
    builder.addCase(
      signUpAdmin.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        setToast("error", action.payload?.message || "Sign up failed");
      }
    );

    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
    });
    
    builder.addCase(
      login.fulfilled,
      (state, action: any) => {
        if (action.payload && action?.payload?.status !== false) {
          if (typeof window !== "undefined") {
            const token = sessionStorage.getItem("token");
            if (token) {
              try {
                const decodedToken: any = jwtDecode(token);
                
                state.isAuth = true;
                state.admin = decodedToken;
                setToken(action.payload.data);
                SetDevKey(key);
                
                // Store in sessionStorage
                sessionStorage.setItem("admin_", JSON.stringify(decodedToken));
                sessionStorage.setItem("isAuth", "true");
                
                const encrypted = CryptoJS.AES.encrypt(action?.meta?.arg?.password, key).toString();
                sessionStorage.setItem("data", encrypted);
                
                setToast("success", "Login Successfully");
              } catch (error) {
                console.error("Token decode error:", error);
                state.isAuth = false;
                sessionStorage.removeItem("isAuth");
                DangerRight("Invalid token");
              }
            } else {
              state.isAuth = false;
              sessionStorage.removeItem("isAuth");
              DangerRight("No token found");
            }
          }
        } else {
          state.isAuth = false;
          if (typeof window !== "undefined") {
            sessionStorage.removeItem("isAuth");
          }
          DangerRight(action.payload?.data?.message || action?.payload?.message || "Login failed");
        }
        state.isLoading = false;
      }
    );
    
    builder.addCase(
      login.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.isAuth = false;
        if (typeof window !== "undefined") {
          sessionStorage.removeItem("isAuth");
        }
        setToast("error", action.payload?.message || "Login failed");
      }
    );

    builder.addCase(
      sendEmailandForgotPassword.pending,
      (state) => {
        state.isLoading = true;
      }
    );

    builder.addCase(
      sendEmailandForgotPassword.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        if (action.payload?.data?.status === true) {
          setToast("success", action?.payload?.data?.message);
        } else if (action?.payload?.data?.status === false) {
          DangerRight(action?.payload?.data?.message || action?.payload?.message);
        }
      }
    );
    
    builder.addCase(
      sendEmailandForgotPassword.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        setToast("error", action.payload?.message || "Request failed");
      }
    );

    builder.addCase(
      adminProfileGet.pending,
      (state) => {
        state.isLoading = true;
      }
    );
    
    builder.addCase(
      adminProfileGet.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.admin = {
          ...state.admin,
          _id: action.payload?.data?.data?._id,
          flag: action.payload?.data?.data?.flag,
          name: action.payload?.data?.data?.name,
          email: action.payload?.data?.data?.email,
          image: action.payload?.data?.data?.image,
          password: action.payload?.data?.data?.password,
        };
      }
    );
    
    builder.addCase(
      adminProfileGet.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        setToast("error", action.payload?.message || "Failed to get profile");
      }
    );

    builder.addCase(
      adminProfileUpdate.pending,
      (state) => {
        state.isLoading = true;
      }
    );
    
    builder.addCase(
      adminProfileUpdate.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        if (action.payload.data?.status === true) {
          const prevEmail = state.admin?.email;
          const updatedEmail = action.payload.data.data.email;

          state.admin = action.payload.data.data;
          setToast("success", "Admin Profile Update Successful");
          
          if (prevEmail && updatedEmail && prevEmail !== updatedEmail) {
            setTimeout(() => {
              window.location.href = "/";
            }, 1000);
          }
        } else {
          setToast("error", action.payload.data.message);
        }
      }
    );

    builder.addCase(
      adminProfileUpdate.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        setToast("error", action.payload?.message || "Update failed");
      }
    );

    builder.addCase(
      updateAdminPassword.pending,
      (state) => {
        state.isLoading = true;
      }
    );
    
    builder.addCase(
      updateAdminPassword.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        if (action.payload.data?.status === true) {
          state.admin = action.payload.data?.data;
          setToast("success", "Admin Password Update Successful");
          window.location.href = "/";
        } else {
          setToast("error", action.payload.data.message);
        }
      }
    );
    
    builder.addCase(
      updateAdminPassword.rejected,
      (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        setToast("error", action.payload?.message || "Password update failed");
      }
    );
  },
});

export const { logoutApi, setLoading, setAuth, initializeAuth } = adminSlice.actions;
export default adminSlice.reducer;