import { useNavigate } from "react-router";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../Utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { FaSignOutAlt } from "react-icons/fa";
import { useEffect } from "react";
import { addUser, removeUser } from "../Utils/userSlice";
import { NETFLIX_LOGO, SUPPORTED_LANGUAGE } from "../Utils/Constants";
import { toggleGptSearchView } from "../Utils/gptSlice";
import { changeLanguage } from "../Utils/configSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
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

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };
  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div className="">
      <div className="absolute w-full bg-linear-to-b from-black z-10 flex justify-between items-center">
        <img className="w-60 py-2 px-8" src={NETFLIX_LOGO} alt="logo" />
        {user && (
          <div className="p-8 font-bold mr-10 text-xl flex ">
            <div className="relative inline-block">
              {showGptSearch && (
                <select
                  className="appearance-none bg-neutral-900 text-white text-sm md:text-base border border-neutral-700 rounded-lg pl-4 pr-10 py-2.5 cursor-pointer outline-none transition-all duration-200 hover:border-neutral-500 focus:border-red-600 focus:shadow-[0_0_10px_rgba(220,38,38,0.4)]"
                  onChange={handleLanguageChange}
                >
                  {SUPPORTED_LANGUAGE.map((lang) => (
                    <option
                      key={lang.indentifier}
                      value={lang.indentifier}
                      className="bg-neutral-900 text-white"
                    >
                      {lang.name}
                    </option>
                  ))}
                </select>
              )}

              {/* custom dropdown arrow, since appearance-none removes the native one */}
              {showGptSearch && (
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
            </div>
            <button
              className="cursor-pointer text-sm font-medium py-2.5 px-6 mx-4 bg-linear-to-r from-purple-700 to-purple-500 text-white rounded-lg flex items-center gap-2 shadow-lg shadow-purple-800/30 transition-all duration-300 ease-out hover:from-purple-600 hover:to-purple-400 hover:shadow-purple-500/50 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 active:translate-y-0"
              onClick={handleGptSearchClick}
            >
              {showGptSearch ? "Home Page" : "GPT Search"}
            </button>
            <button
              className="cursor-pointer text-sm py-2 px-5 mx-4 bg-red-700 text-white rounded-lg items-center"
              onClick={handlesSignOut}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Header;
