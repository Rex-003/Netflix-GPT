import { useNavigate } from "react-router";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../Utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { FaSignOutAlt } from "react-icons/fa";
import { useEffect } from "react";
import { addUser, removeUser } from "../Utils/userSlice";
import { NETFLIX_LOGO } from "../Utils/Constants";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const handlesSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful
      })
      .catch((error) => {});
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
        // ...
      }
    });
    // Unsubscribe when the component is unmounted
    return () => unsubscribe();
  }, []);
  return (
    <div className="">
      <div className="absolute w-full bg-linear-to-b from-black z-10 flex justify-between">
        <img className="w-60 py-2 px-8" src={NETFLIX_LOGO} alt="logo" />
        {user && (
          <div className="p-8 font-bold mr-10 text-xl">
            <button className="cursor-pointer" onClick={handlesSignOut}>
              <FaSignOutAlt color="white" size={35} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Header;
