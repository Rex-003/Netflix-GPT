import { useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../Utils/firebase";
import { useSelector } from "react-redux";
import { FaSignOutAlt } from "react-icons/fa";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const handlesSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful
        navigate("/");
      })
      .catch((error) => {
        navigate("/error");
      });
  };
  return (
    <div className="">
      <div className="absolute w-full bg-linear-to-b from-black z-10 flex justify-between">
        <img
          className="w-60 py-2 px-8"
          src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
          alt="logo"
        />
        {user && (
          <div className="p-8 font-bold mr-10 text-xl">
            <button className="cursor-pointer" onClick={handlesSignOut}>
              <FaSignOutAlt size={35} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Header;
