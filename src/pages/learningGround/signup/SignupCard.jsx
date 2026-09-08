import { Eye, EyeClosed } from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

import Typewriter from "../../../components/learningGround/Typewriter";

import SignupSocialLogin from "./SignupSocialLogin";

import {
  CODEARENA_LOGO,
  indianStates,
  TURNSTILE_SITE_KEY,
} from "./signupConstants";

import { NavLink } from "react-router";

const SignupCard = ({
  isModal,
  form,
}) => {
  const {
    register,
    handleSubmit,
    onSubmit,

    errors,
    isSubmitted,

    username,
    password,
    confirmPassword,
    emailId,

    strength,

    loading,

    isUsernameValid,
    isEmailValid,
    isPasswordValid,
    isConfirmPasswordValid,

    passwordBreached,
    passwordBreachStatus,

    showPassword,
    setShowPassword,

    showConfirmPassword,
    setShowConfirmPassword,

    isTurnstileVerified,
    setIsTurnstileVerified,

    showTurnstileShimmer,
    turnstileRef,

    location,

    handleSocialLoginDevelopment,
  } = form;

  return (
    <div
      className={`
        card
        w-full
        max-w-sm
        relative
        transition-all
        duration-700
        ease-in-out

        ${isModal
          ? "shadow-none"
          : "shadow-xl"}

        bg-gradient-to-r
        from-[#e0f7fa]
        via-[#ffffff]
        to-[#fce4ec]

        hover:from-[#fce4ec]
        hover:via-[#ffffff]
        hover:to-[#e0f7fa]

        border
        border-black/5
      `}
    >
      <div className="card-body items-center text-center px-8 py-4">

        {/* Logo */}

        <div
          className="
            group
            flex
            items-center
            gap-2
            cursor-pointer
            transition-transform
            duration-300
            ease-out
            hover:scale-105
            active:scale-95
          "
        >
          <img
            src={CODEARENA_LOGO}
            alt="7CodeArena"
            className="
              h-20
              w-20
              select-none
              transition-transform
              duration-300
              ease-out
              hover:scale-125
            "
          />
        </div>

        {/* Title */}

        <h2
          className="
            card-title
            text-2xl
            select-none
            transition-transform
            duration-300
            ease-out
            hover:scale-125
            font-josefin-title
          "
        >
          <Typewriter text="7CodeArena" />
        </h2>

        {/* Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full font-josefin-title"
        >

          {/* USERNAME */}

          <div className="text-gray-800 form-control relative w-full mt-3">

            <input
              type="text"
              placeholder="Username*"
              className={`
                input
                input-bordered
                w-full
                ${errors.username
                  ? "input-error"
                  : ""}
                shadow-none
                transition-[border-color,font-size]
                duration-300
                ease-out
                hover:border-black
                hover:text-[1.05rem]
                focus:text-[1.05rem]
                focus:ring
                focus:ring-yellow-500
                focus-ring-offset-1
                focus:outline-none
              `}
              {...register("username")}
            />

            {isUsernameValid && (
              <span className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-green-600
                z-10
              ">
                ✓
              </span>
            )}

            <div className="w-full text-left mt-2">
              {isSubmitted &&
                errors.username && (
                  <span className="block text-error text-sm">
                    {errors.username.message}
                  </span>
                )}
            </div>
          </div>

          {/* PASSWORD */}

          <div className="text-gray-800 form-control relative w-full mt-3">

            <div className="relative w-full">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Password*"
                className={`
                  input
                  input-bordered
                  w-full
                  pr-10
                  ${errors.password
                    ? "input-error"
                    : ""}
                  shadow-none
                  transition-[border-color,font-size]
                  duration-300
                  ease-out
                  hover:border-black
                  hover:text-[1.05rem]
                  focus:text-[1.05rem]
                  focus:ring
                  focus:ring-yellow-500
                  focus-ring-offset-1
                  focus:outline-none
                `}
                {...register("password")}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    (prev) => !prev
                  )
                }
                className="
                  absolute
                  z-10
                  top-1/2
                  right-2
                  -translate-y-1/2
                  flex
                  items-center
                  text-gray-400
                  hover:text-[#455a64]
                  transition-colors
                  duration-200
                "
              >
                {showPassword ? (
                  <Eye size={15} />
                ) : (
                  <EyeClosed size={15} />
                )}
              </button>

              {isPasswordValid && (
                <span className="
                  absolute
                  right-10
                  top-1/2
                  -translate-y-1/2
                  text-green-600
                  z-10
                ">
                  ✓
                </span>
              )}

            </div>

            {/* Strength */}

            <div className="mt-2 min-h-[20px]">

              <div className="flex gap-1">
                {[1, 2, 3, 4].map(
                  (level) => (
                    <div
                      key={level}
                      className={`
                        h-1
                        w-full
                        rounded
                        transition-all
                        ${
                          strength >= level
                            ? level === 1
                              ? "bg-red-500"
                              : level === 2
                              ? "bg-yellow-500"
                              : level === 3
                              ? "bg-green-400"
                              : "bg-green-700"
                            : "bg-gray-300"
                        }
                      `}
                    />
                  )
                )}
              </div>

              <p className="text-xs mt-1 text-gray-500 min-h-[1em]">
                {strength === 1 &&
                  "Weak Password"}

                {strength === 2 &&
                  "Fair Password"}

                {strength === 3 &&
                  "Good Password"}

                {strength === 4 &&
                  "Strong Password"}
              </p>
            </div>

            {/* Breach */}

            <div>
              {passwordBreachStatus ===
                "checking" && (
                <p className="text-xs text-gray-400">
                  Checking password safety…
                </p>
              )}

              {passwordBreachStatus ===
                "idle" &&
                passwordBreached && (
                  <p className="text-xs text-orange-500">
                    ⚠️ This password appeared
                    in known data breaches
                  </p>
                )}
            </div>

            {/* Password error */}

            <div className="w-full text-left">
              {isSubmitted &&
                errors.password && (
                  <span className="block text-error text-sm">
                    {errors.password.message}
                  </span>
                )}
            </div>

          </div>

          {/* CONFIRM PASSWORD */}

          <div className="text-gray-800 form-control relative w-full mt-2">

            <div className="relative w-full">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm Password*"
                className={`
                  input
                  input-bordered
                  w-full
                  ${errors.confirmPassword
                    ? "input-error"
                    : ""}
                  shadow-none
                  transition-[border-color,font-size]
                  duration-300
                  ease-out
                  hover:border-black
                  hover:text-[1.05rem]
                  focus:text-[1.05rem]
                  focus:ring
                  focus:ring-yellow-500
                  focus-ring-offset-1
                  focus:outline-none
                `}
                {...register(
                  "confirmPassword"
                )}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (prev) => !prev
                  )
                }
                className="
                  absolute
                  z-10
                  top-1/2
                  -translate-y-1/2
                  right-0
                  flex
                  items-center
                  pr-3
                  text-gray-400
                  hover:text-[#455a64]
                  transition-colors
                  duration-200
                "
              >
                {showConfirmPassword ? (
                  <Eye size={15} />
                ) : (
                  <EyeClosed size={15} />
                )}
              </button>

              {isConfirmPasswordValid && (
                <span className="
                  absolute
                  right-10
                  top-1/2
                  -translate-y-1/2
                  text-green-600
                  z-10
                ">
                  ✓
                </span>
              )}

            </div>

            <div className="w-full text-left mt-2">
              {isSubmitted &&
                errors.confirmPassword && (
                  <span className="block text-error text-sm">
                    {
                      errors.confirmPassword
                        .message
                    }
                  </span>
                )}
            </div>

          </div>

          {/* EMAIL */}

          <div className="text-gray-800 form-control relative w-full mt-3">

            <input
              type="email"
              placeholder="E-mail address*"
              className={`
                input
                input-bordered
                w-full
                ${errors.emailId
                  ? "input-error"
                  : ""}
                shadow-none
                transition-[border-color,font-size]
                duration-300
                ease-out
                hover:border-black
                hover:text-[1.05rem]
                focus:text-[1.05rem]
                focus:ring
                focus:ring-yellow-500
                focus-ring-offset-1
                focus:outline-none
              `}
              {...register("emailId")}
            />

            {isEmailValid && (
              <span className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-green-600
                z-10
              ">
                ✓
              </span>
            )}

            <div className="w-full text-left mt-2">
              {isSubmitted &&
                errors.emailId && (
                  <span className="block text-error text-sm">
                    {errors.emailId.message}
                  </span>
                )}
            </div>

          </div>

          {/* STATE */}

          <div className="text-gray-800 form-control relative w-full mt-3">

            <select
              className={`
                select
                select-bordered
                w-full
                ${errors.state
                  ? "select-error"
                  : ""}
                shadow-none
                transition-[border-color,font-size]
                duration-300
                ease-out
                hover:border-black
                focus:ring
                focus:ring-yellow-500
                focus-ring-offset-1
                focus:outline-none
              `}
              {...register("state")}
              defaultValue=""
            >
              <option
                value=""
                disabled
              >
                Select your state in India*
              </option>

              {indianStates.map(
                (stateName) => (
                  <option
                    key={stateName}
                    value={stateName}
                  >
                    {stateName}
                  </option>
                )
              )}
            </select>

            <div className="w-full text-left mt-2">
              {isSubmitted &&
                errors.state && (
                  <span className="block text-error text-sm">
                    {errors.state.message}
                  </span>
                )}
            </div>

          </div>

          {/* TURNSTILE */}

          <div className="mt-3 flex flex-col items-center">

            <div className="relative w-[300px] h-[65px]">

              <div
                className={`
                  absolute
                  inset-0
                  rounded-md
                  animate-shimmer
                  z-10
                  transition-opacity
                  duration-300
                  pointer-events-none
                  ${
                    showTurnstileShimmer
                      ? "opacity-100"
                      : "opacity-0"
                  }
                `}
              />

              <Turnstile
                ref={turnstileRef}
                siteKey={
                  TURNSTILE_SITE_KEY
                }
                onSuccess={(token) => {
                  form.setValue(
                    "turnstileToken",
                    token,
                    {
                      shouldValidate:
                        true,
                    }
                  );

                  setIsTurnstileVerified(
                    true
                  );
                }}
                onExpire={() => {
                  form.setValue(
                    "turnstileToken",
                    "",
                    {
                      shouldValidate:
                        true,
                    }
                  );

                  setIsTurnstileVerified(
                    false
                  );
                }}
              />

            </div>

            <div className="w-full text-left mt-2">
              {isSubmitted &&
                errors.turnstileToken && (
                  <span className="block text-error text-sm">
                    {
                      errors.turnstileToken
                        .message
                    }
                  </span>
                )}
            </div>

          </div>

          {/* SUBMIT */}

          <div className="form-control w-full mt-3 flex">

            <div
              className={`
                w-full
                ${
                  loading ||
                  !isTurnstileVerified
                    ? "cursor-not-allowed"
                    : "cursor-pointer"
                }
              `}
            >
              <button
                type="submit"
                disabled={
                  loading ||
                  !isTurnstileVerified
                }
                className={`
                  btn
                  w-full
                  border-none
                  text-white
                  bg-gradient-to-r
                  from-[#455a64]
                  to-[#1c313a]
                  transition-all
                  duration-300
                  opacity-100
                  disabled:opacity-60
                  ${
                    loading
                      ? "loading"
                      : ""
                  }
                  group
                `}
              >
                {!loading && (
                  <span
                    className="
                      inline-block
                      transform
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:scale-120
                      group-active:scale-95
                      font-noto
                    "
                  >
                    Sign Up
                  </span>
                )}

                {loading &&
                  "Signing Up..."}
              </button>
            </div>

          </div>

        </form>

        {/* LOGIN */}

        <div className="
          text-gray-800
          mt-3
          text-sm
          font-semibold
        ">
          <span>
            Have an account?{" "}

            <NavLink
              to={`/accounts/login${location.search}`}
              state={
              isModal
                ? {
                    backgroundLocation:
                      location.state
                        ?.backgroundLocation ||
                      location,
                  }
                : undefined
            }
              className="
                inline-block
                cursor-pointer
                font-bold
                text-[#455a64]
                transform
                transition-all
                duration-300
                ease-out
                hover:scale-110
                hover:text-[#455a64]
                relative
                after:absolute
                after:left-0
                after:-bottom-1
                after:h-[2px]
                after:w-0
                after:bg-[#00b8a3]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Sign In
            </NavLink>
          </span>
        </div>

        {/* SOCIAL */}

        <div className="
          text-gray-800
          mt-3
          text-sm
          font-semibold
        ">
          <p>
            or you can sign in with
          </p>
        </div>

        <SignupSocialLogin
          onDevelopment={
            handleSocialLoginDevelopment
          }
        />

      </div>
    </div>
  );
};

export default SignupCard;