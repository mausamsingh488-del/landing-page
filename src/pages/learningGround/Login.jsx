// src/pages/learningGround/Login.jsx

import Header from "../../components/learningGround/Header";
import Footer2 from "../../components/learningGround/Footer";
import LoginCard from "./login/LoginCard";
import LoginNoticeBar from "./login/LoginNoticeBar";
import { useLoginForm } from "./login/useLoginForm";

const Login = ({ isModal = false }) => {
  const form = useLoginForm();

  if (isModal) {
    return (
      <div className="relative z-[60]">
        <LoginCard isModal={true} form={form} />
      </div>
    );
  }

  return (
    <div
      className="auth-page min-h-screen flex flex-col ca-hero-grid"
      style={{
        backgroundColor: "var(--ca-bg)",
        color: "var(--ca-text)",
      }}
    >
      <Header />
      <LoginNoticeBar />
      <main className="flex-grow flex items-center justify-center px-4 py-10">
        <LoginCard isModal={false} form={form} />
      </main>
      <Footer2 />
    </div>
  );
};

export default Login;
