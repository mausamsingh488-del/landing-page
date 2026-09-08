import Header from "../../components/learningGround/Header";
import Footer2 from "../../components/learningGround/Footer";

import SignupCard from "./signup/SignupCard";
import SignupNoticeBar from "./signup/SignupNoticeBar";

import { useSignupForm } from "./signup/useSignupForm";

const Signup = ({
  isModal = false,
  onClose,
}) => {
  const form = useSignupForm();

  // ------------------------------------------
  // MODAL
  // ------------------------------------------

  if (isModal) {
    return (
      <div className="relative z-[60]">
        <SignupCard
          isModal={true}
          form={form}
        />
      </div>
    );
  }

  // ------------------------------------------
  // FULL PAGE
  // ------------------------------------------

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(90deg, #fce4ec 0%, #ffffff 50%, #e0f7fa 100%)",

        border:
          "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <Header />

      <SignupNoticeBar />

      <main className="
        flex-grow
        flex
        items-center
        justify-center
        p-2
      ">
        <SignupCard
          isModal={false}
          form={form}
        />
      </main>

      <Footer2 />
    </div>
  );
};

export default Signup;