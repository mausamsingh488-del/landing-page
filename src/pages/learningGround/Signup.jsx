import Header from "../../components/learningGround/Header";
import Footer2 from "../../components/learningGround/Footer";
import SignupCard from "./signup/SignupCard";
import SignupNoticeBar from "./signup/SignupNoticeBar";
import { useSignupForm } from "./signup/useSignupForm";

const Signup = ({ isModal = false }) => {
  const form = useSignupForm();

  if (isModal) {
    return (
      <div className="relative z-[60]">
        <SignupCard isModal={true} form={form} />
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
      <SignupNoticeBar />
      <main className="flex-grow flex flex-col items-center justify-start px-4 pt-8 pb-14">
        <SignupCard isModal={false} form={form} />
      </main>
      <Footer2 />
    </div>
  );
};

export default Signup;
