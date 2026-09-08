import { Routes, Route, useNavigate, useLocation } from "react-router";
import { Toaster } from "react-hot-toast";
import { X } from "lucide-react";

import AppRoutes from "./AppRoutes";

import Signup from "../pages/learningGround/Signup";
import Login from "../pages/learningGround/Login";

export default function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state;

  const handleCloseModal = () => {
    const backPath =
      state?.backgroundLocation?.pathname || "/";

    const backSearch =
      state?.backgroundLocation?.search || "";

    navigate(
      backPath + backSearch,
      { replace: true }
    );
  };

  return (
    <>
      {/* Toast notifications */}
      <Toaster
        position="top-center"
        reverseOrder={false}
      />

      {/* Main Routes */}
      <AppRoutes
        location={
          state?.backgroundLocation || location
        }
      />

      {/* Modal Overlay Shell for login/signup */}
      {state?.backgroundLocation && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-[370px] bg-white rounded-lg flex flex-col shadow-2xl overflow-hidden"
            style={{
              maxHeight: "calc(100vh - 35px)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-800 hover:text-black z-[1002] p-1 hover:bg-white rounded-full transition-all"
            >
              <X size={24} />
            </button>

            <div className="overflow-y-auto custom-scrollbar flex-grow">
              <Routes>
                <Route
                  path="/accounts/login"
                  element={
                    <Login
                      isModal={true}
                      onClose={handleCloseModal}
                    />
                  }
                />

                <Route
                  path="/accounts/signup"
                  element={
                    <Signup
                      isModal={true}
                      onClose={handleCloseModal}
                    />
                  }
                />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </>
  );
}