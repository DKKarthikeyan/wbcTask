import { useEffect, useState, useRef, forwardRef } from "react";
import { ImProfile } from "react-icons/im";
import { FaAngleDown } from "react-icons/fa6";
import { Tooltip } from "primereact/tooltip";
import { CgProfile } from "react-icons/cg";
import { showToast } from "../helper/HelperFunction/helperFunction";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  initiateFetchLoggedInUser,
  initiatePatchToken,
} from "../store/action";
import type { RootState } from "../store";
import CustomLoader from "./CustomLoaderModel";
import {
  toggleVerticalMenu,
} from "../store/Menu/action";
import { IoLogOutOutline } from "react-icons/io5";

const HeaderModel = forwardRef<HTMLDivElement, {}>((_, ref) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isLoading = useSelector(
    (state: RootState) => state.registerLoginUserDetails?.loading
  );
  const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );


  const dispatch = useDispatch();
  const loggedInUser = useSelector(
    (state: RootState) => state.registerLoginUserDetails.user
  );
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = async () => {
    if (loggedInUser) {
      dispatch(initiatePatchToken({ id: loggedInUser.id, token: "" }));
    }
    localStorage.removeItem("custom_token");
    localStorage.removeItem("home_searchTerm");
    showToast("Logged out successfully", "info");
    navigate("/");
  };

  useEffect(() => {
    const fetchLoginUser = async () => {
      let loggedInId = localStorage.getItem("LoggedInId");
      dispatch(initiateFetchLoggedInUser(loggedInId));
    };

    fetchLoginUser();
  }, [dispatch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (isLoading) {
    return <CustomLoader />;
  }


  return (
    <div
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-50 px-6 bg-white border-b border-gray-200 shadow-md horizontalNavbar ${
        isVerticalMenuCollapsed ? "collapsedHorizontalNavbar" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Ham burger */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              dispatch(toggleVerticalMenu());
            }}
          >
            <GiHamburgerMenu />
          </button>
        </div>

        {/* Profile Section */}
        <div className="flex items-center space-x-4">
          {/* Profile Section */}
          <div
            className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg transition-all duration-200 hover:bg-gray-50"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            ref={dropdownRef}
          >
            <Tooltip target=".ProfileIcon" />
            <div
              className="ProfileIcon p-2 rounded-full bg-gray-100 text-gray-600
              "
              data-pr-tooltip={loggedInUser?.name}
              data-pr-position="bottom"
            >
              <CgProfile className="w-6 h-6" />
            </div>
            <div className="hidden lg:block">
              <p className="font-medium text-gray-900">{loggedInUser?.name}</p>
              <p className="text-sm text-gray-600">{loggedInUser?.userType}</p>
            </div>
            <div
              className={`transition-transform duration-200 ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            >
              <FaAngleDown className="w-4 h-4 text-gray-600" />
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 rounded-lg border bg-white border-gray-200 shadow-md">
                <div className="py-1">
                  <div className="flex-center py-1 gap-2 border-b-2 border-b-blue-400 lg:hidden">
                    <p className="font-medium text-gray-900">
                      {loggedInUser?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      ({loggedInUser?.userType})
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("/profile")}
                    className="flex gap-1 items-center w-full text-left px-4 py-2 text-sm transition-colors duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  >
                    <ImProfile /> My profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex gap-1 items-center w-full text-left px-4 py-2 text-sm transition-colors duration-200 text-red-600 hover:bg-gray-100 hover:text-red-700"
                  >
                    <IoLogOutOutline /> Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export default HeaderModel;
