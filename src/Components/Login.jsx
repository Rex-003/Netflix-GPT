import { useState, useRef } from "react";
import Header from "./Header";
import { Link, useNavigate } from "react-router";
import { validate } from "../Utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../Utils/userSlice";

const Login = () => {
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const dispatch = useDispatch();
  const handleSignInForm = () => {
    setIsSignedIn(!isSignedIn);
  };
  const navigate = useNavigate();
  // We will be fetching the email and the password from the help of the useRef
  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const handleSumbitButton = () => {
    const message = validate(email.current.value, password.current.value);
    setErrorMessage(message);
    if (message) return;
    // here is the actual sign in and sign up logic
    if (!isSignedIn) {
      // Here is the sign up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: "https://example.com/jane-q-user/profile.jpg",
          })
            .then(() => {
              // Profile updated!
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                }),
              );
              navigate("/browse");
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + " " + errorMessage);
        });
    } else {
      // Here is the sign in logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + " " + errorMessage);
        });
    }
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
      <form
        onSubmit={(e) => e.preventDefault()}
        className=" items-center absolute text-white w-1/4 mt-36 mx-auto left-0 right-0 p-12 bg-black/70 rounded-xl backdrop-blur-xs border border-white/20 "
      >
        <h1 className="font-bold text-3xl my-4">
          {isSignedIn ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignedIn && (
          <input
            ref={name}
            className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
            type="text"
            placeholder="Name"
          />
        )}
        <input
          ref={email}
          className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
          type="email"
          placeholder="email"
        />
        <input
          ref={password}
          className="w-full p-3 my-4 outline-1 outline-gray-500 rounded-xl"
          type="password"
          placeholder="password"
        />
        <p className="text-red-700 font-bold text-lg p-2">{errorMessage}</p>
        <button
          className="w-full p-3 my-6 bg-red-700 rounded-xl cursor-pointer"
          type="Submit"
          onClick={handleSumbitButton}
        >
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
