"use client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/store/store";
import { useRouter } from "next/navigation";
import { login, setLoading, initializeAuth } from "@/store/adminSlice";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "../component/lib/firebaseConfig";
import { DangerRight } from "@/api/toastServices";
import loginImage from "@/assets/images/login2.png";
import { projectName } from "@/utils/config";
import Logo from "../assets/images/logo.png";

interface RootState {
  admin: {
    isAuth: boolean;
    admin: Object;
    isLoading: boolean;
    isInitialized: boolean;
  };
}

export default function Login() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuth, isLoading, isInitialized } = useSelector(
    (state: RootState) => state.admin
  );
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [error, setError] = useState({
    email: "",
    password: "",
  });
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Initialize auth state on mount
  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  // Check auth status and redirect if already logged in
  useEffect(() => {
    if (!isInitialized) return;
    
    const checkAuth = () => {
      const token = sessionStorage.getItem("token");
      const isAuthStorage = sessionStorage.getItem("isAuth");
      
      // If we have valid auth tokens, redirect to dashboard
      if (token && isAuthStorage === "true" && isAuth) {
        router.replace("/dashboard");
        return true;
      }
      return false;
    };

    // Firebase auth listener
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && sessionStorage.getItem("token")) {
        const isAuthenticated = checkAuth();
        if (!isAuthenticated) {
          setIsCheckingAuth(false);
        }
      } else {
        setIsCheckingAuth(false);
      }
    });

    // Initial check
    const isAuthenticated = checkAuth();
    if (!isAuthenticated) {
      setIsCheckingAuth(false);
    }

    return () => unsubscribe();
  }, [isAuth, isInitialized, router]);

  // Handle successful login redirect
  useEffect(() => {
    if (isAuth && !loginLoading && !isCheckingAuth) {
      // Small delay to ensure everything is properly set
      const timer = setTimeout(() => {
        router.replace("/dashboard");
      }, 300);
      
      return () => clearTimeout(timer);
    }
  }, [isAuth, loginLoading, isCheckingAuth, router]);

  const handleSubmit = async () => {
    if (loginLoading) return;
    
    setLoginLoading(true);
    dispatch(setLoading(true));
    
    // Reset errors
    setError({ email: "", password: "" });
    
    // Validate inputs
    if (!email || !password) {
      let errorObj: any = {};
      if (!email) errorObj.email = "Email Is Required!";
      if (!password) errorObj.password = "Password is required!";
      setError(errorObj);
      dispatch(setLoading(false));
      setLoginLoading(false);
      return;
    }

    try {
      // First, login with Firebase
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      
      if (!userCredential.user) {
        throw new Error("No user found after login");
      }

      const uid = userCredential.user.uid;
      
      // Get Firebase Auth Token
      const token = await userCredential.user.getIdToken(true);
      
      // Store token in sessionStorage
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("uid", uid);

      // Then dispatch Redux login with the payload
      const payload: any = {
        email,
        password,
      };
      
      // Dispatch the login thunk
      await dispatch(login(payload));
      
    } catch (error: any) {
      console.error("Login error:", error);
      
      // Clear any stored auth data on error
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("isAuth");
      sessionStorage.removeItem("uid");
      
      // Provide specific error messages
      if (error.code === 'auth/user-not-found') {
        DangerRight("User not found. Please check your email.");
      } else if (error.code === 'auth/wrong-password') {
        DangerRight("Incorrect password. Please try again.");
      } else if (error.code === 'auth/too-many-requests') {
        DangerRight("Too many attempts. Please try again later.");
      } else if (error.code === 'auth/invalid-email') {
        DangerRight("Invalid email format.");
      } else {
        DangerRight("Invalid credentials. Please check your email and password.");
      }
      
      dispatch(setLoading(false));
      setLoginLoading(false);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  // Show loading while checking auth
  if (isCheckingAuth || !isInitialized) {
    return (
      <div className="login-container d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Show loading if already authenticated
  if (isAuth) {
    return (
      <div className="login-container d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="image-section">
        <img
          src={loginImage.src}
          alt="Login Visual"
          className="login-visual"
        />
      </div>

      <div className="form-section d-flex flex-column align-items-center justify-content-center w-50 login-custom-form">
        <div className="">
          <div className="logologin">
            <img src={Logo.src} width={80} height={80} alt="Logo" />
          </div>

          <h2 className="title">Login to your account</h2>
          <p className="subtitle">
            Let's connect, chat, and spark real connections. Enter your
            credentials to continue your journey on {projectName}.
          </p>

          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Enter your Email</label>
              <input
                type="email"
                value={email}
                placeholder="Enter your email"
                onKeyDown={handleKeyPress}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError({ ...error, email: "" });
                }}
                disabled={loginLoading || isLoading}
              />
              <span className="text-danger" style={{ fontSize: "12px" }}>
                {error.email}
              </span>
            </div>

            <div className="form-group" style={{ position: "relative" }}>
              <label className="mt-2">Enter your Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="Enter your password"
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError({ ...error, password: "" });
                }}
                onKeyDown={handleKeyPress}
                disabled={loginLoading || isLoading}
              />
              <span className="text-danger" style={{ fontSize: "12px" }}>
                {error.password}
              </span>
              <span
                onClick={() => !loginLoading && setShowPassword((prev) => !prev)}
                className="showpassword"
                style={{
                  position: "absolute",
                  top: "75%",
                  right: "10px",
                  transform: "translateY(-50%)",
                  cursor: loginLoading ? "not-allowed" : "pointer",
                  fontSize: "18px",
                  color: "#aaa",
                  opacity: loginLoading ? 0.5 : 1,
                }}
              >
                {showPassword ? (
                  <i className="fa-solid fa-eye"></i>
                ) : (
                  <i className="fa-solid fa-eye-slash"></i>
                )}
              </span>
            </div>

            <div className="form-actions">
              <button
                type="button"
                disabled={isLoading || loginLoading}
                onClick={handleSubmit}
                className="login-btn"
              >
                {loginLoading || isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Loading...
                  </>
                ) : (
                  "Log In"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}