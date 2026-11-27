import React, { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";
import { AddProblem, Home, Login, Problem, Singup } from "./pages";
import { useAuthStore } from "./store/useAuthStore";
import { Loader } from "lucide-react";
import { AdminRoute, Layout } from "./components";
import LandingPage from "./pages/landingPage/LandingPage";
import ContactUs from "./pages/ContactUs";
import LandingLayout from "./Layouts/LandingLayout";

function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-start">
      <Toaster />
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contactus" element={<ContactUs />} />
        </Route>

        <Route path="/home" element={<Layout />}>
          <Route
            index
            element={authUser ? <Home /> : <Navigate to={"/login"} />}
          />
        </Route>

        <Route
          path="/signup"
          element={!authUser ? <Singup /> : <Navigate to={"/"} />}
        />
        <Route
          path="/login"
          element={!authUser ? <Login /> : <Navigate to={"/"} />}
        />

        <Route
          path="/problem/:id"
          element={authUser ? <Problem /> : <Navigate to="/login" />}
        />

        <Route element={<AdminRoute />}>
          <Route
            path="/add-problem"
            element={authUser ? <AddProblem /> : <Navigate to="/" />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
