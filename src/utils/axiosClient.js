import axios from "axios";
import toast from "react-hot-toast";

let isShowingSessionToast = false; // Prevent duplicate toasts

const axiosClient = axios.create({
    baseURL: "http://localhost:3000/",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const currentPath = window.location.pathname;

        // 🚫 403 - Admin restriction
        if (status === 403) {
            toast.error("🚫 Access Denied: Admin privileges required.");
        }

        // 🔐 401 - Unauthorized
        if (
            status === 401 &&
            !currentPath.includes("/accounts/login")
        ) {
            const hadSession = localStorage.getItem("hadSession") === "true";

            // Only show toast if user previously logged in
            if (hadSession && !isShowingSessionToast) {
                isShowingSessionToast = true;

                toast.error("Session expired. Please log in again.");

                // Clear stored session flag
                localStorage.removeItem("hadSession");

                // Reset guard after delay
                setTimeout(() => {
                    isShowingSessionToast = false;
                }, 3000);
            }
        }

        return Promise.reject(error);
    }
);

export default axiosClient;