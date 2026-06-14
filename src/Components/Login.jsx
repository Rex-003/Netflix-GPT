import { useState } from "react";
import Header from "./Header";
import { Link } from "react-router";

const Login = () => {
  const [isSignedIn, setIsSignedIn] = useState(true);
  const handleSignInForm = () => {
    setIsSignedIn(!isSignedIn);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          className="items-center object-cover"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/8027eb3f-343a-499d-9892-e683c12e3cb1/web/IN-en-20260608-TRIFECTA-perspective_d70af879-e407-4aee-8615-4c82210065d5_large.jpg"
          alt="background_image"
        />
      </div>
      <form className=" items-center absolute text-white w-1/4 mt-36 mx-auto left-0 right-0 p-12 bg-black/70 rounded-xl backdrop-blur-xs border border-white/20 ">
        <h1 className="font-bold text-3xl my-4">
          {isSignedIn ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignedIn && (
          <input
            className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
            type="text"
            placeholder="Name"
          />
        )}
        <input
          className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
          type="email"
          placeholder="email"
        />
        <input
          className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
          type="password"
          placeholder="password"
        />
        <button className="w-full p-3 my-6 bg-red-700 rounded-xl" type="Submit">
          {isSignedIn ? "Sign In" : "Sign Up"}
        </button>
        <div className="flex items-center">
          <p className="p-1 my-5 text-gray-400">
            {isSignedIn ? "New to Netflix?" : "Already Have an Account?"}
          </p>
          <Link onClick={handleSignInForm}>
            {isSignedIn ? "Sign Up" : "Sign In"}
          </Link>
        </div>
      </form>
    </div>
  );
};
export default Login;
