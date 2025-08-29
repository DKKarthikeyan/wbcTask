import { forwardRef, useState, useMemo, useEffect } from "react";
import { GiAmericanShield } from "react-icons/gi";
import { IoCreateOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { FaAddressCard, FaHandshake, FaPeopleGroup} from "react-icons/fa6";
import { MdDoubleArrow } from "react-icons/md";
import { MdOutlineEmojiPeople } from "react-icons/md";
import { NavLink, useLocation } from "react-router-dom";
import type { RootState } from "../store";
import { toggleVerticalSubMenu } from "../store/Menu/action";
import { BsDot } from "react-icons/bs";
import { Tooltip } from "primereact/tooltip";
import { ROUTER } from "../Routes/NavigationRoute";
import { LuSquareUser } from "react-icons/lu";

const VerticalMenu = forwardRef<HTMLDivElement, {}>((_, ref) => {
  const [rotate, setRotate] = useState(false);
  const location = useLocation();

  const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );
  const verticalSubMenuName = useSelector(
    (state: RootState) => state.menuReducer.verticalSubMenuName
  );
  const dispatch = useDispatch();

  const isPeopleMenuActive = useMemo(
    () =>
      location.pathname.startsWith(ROUTER.CUSTOMERS) ||
      location.pathname.startsWith(ROUTER.DEALERS),
    [location.pathname]
  );

  // Synchronize rotate state with current route and Redux state
  useEffect(() => {
    // Only update rotate state based on current conditions
    if (isPeopleMenuActive && isVerticalMenuCollapsed) {
      setRotate(true);
    } else {
      setRotate(false);
    }
  }, [isPeopleMenuActive, isVerticalMenuCollapsed]);

  // Handle submenu state synchronization separately
  useEffect(() => {
    if (
      isPeopleMenuActive &&
      isVerticalMenuCollapsed &&
      verticalSubMenuName !== "people"
    ) {
      // If people menu is active and menu is collapsed, ensure submenu is open
      dispatch(toggleVerticalSubMenu("people"));
    }
  }, [
    isPeopleMenuActive,
    isVerticalMenuCollapsed,
    verticalSubMenuName,
    dispatch,
  ]);

  return (
    <>
      <Tooltip target={`${!isVerticalMenuCollapsed ? ".listItemsPost" : ""}`} />
      {!isVerticalMenuCollapsed && (
        <Tooltip target=".listItemsPeopleMgmt">
          <div className="custom-tooltip">
            People Management
            <span className="flex ms-1 ">
              <BsDot className="text-xl" /> Customers <br />
            </span>
            <span className="flex ms-1">
              <BsDot className="text-xl" /> Dealers
            </span>
          </div>
        </Tooltip>
      )}

      <div
        ref={ref}
        className={`verticalMenu verticalMenuWrap  ${
          isVerticalMenuCollapsed ? "CollapsedVerticalMenuWrap" : ""
        }`}
      >
        {/* Brand */}
        <div className="verticalMenu brand mt-4.5 pb-2 lg:pb-3">
          <GiAmericanShield className="menuIcons" />{" "}
          {isVerticalMenuCollapsed && <span className="menuText">POSTERR</span>}
        </div>

        <ul className="verticalMenu menuList py-2">
          {/* Posts */}
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                `verticalMenu listItemsPost ${isActive ? "activeMenu" : ""}`
              }
              data-pr-tooltip="Post"
              data-pr-position="right"
            >
              <IoCreateOutline className="menuIcons" />
              {isVerticalMenuCollapsed && (
                <span className="menuText">Posts</span>
              )}
            </NavLink>
          </li>

          {/* Users */}
          <li className="mt-4">
            <NavLink
              to="/users"
              className={({ isActive }) =>
                `verticalMenu listItemsPost ${isActive ? "activeMenu" : ""}`
              }
              data-pr-tooltip="Users"
              data-pr-position="right"
            >
              <LuSquareUser  className="menuIcons text-sm" />
              {isVerticalMenuCollapsed && (
                <span className="menuText">Users</span>
              )}
            </NavLink>
          </li>

           {/* Users */}
          <li className="mt-4">
            <NavLink
              to="/recruitment"
              className={({ isActive }) =>
                `verticalMenu listItemsPost ${isActive ? "activeMenu" : ""}`
              }
              data-pr-tooltip="Recruitment"
              data-pr-position="right"
            >
              <FaAddressCard className="menuIcons text-sm"/>
              {isVerticalMenuCollapsed && (
                <span className="menuText">Recruitment</span>
              )}
            </NavLink>
          </li>

          {/* People Management */}
          <li
            className={`mt-4 verticalMenu listItemsPeopleMgmt`}
            data-pr-position="right"
          >
            <NavLink
              to="#"
              onClick={(e) => {
                e.preventDefault();
                const newSubMenuState =
                  verticalSubMenuName === "people" ? "" : "people";
                dispatch(toggleVerticalSubMenu(newSubMenuState));
                setRotate(newSubMenuState === "people");
              }}
              className={`peopleMenuLink ${
                isPeopleMenuActive ? "activeMenu" : ""
              }`}
            >
              <FaPeopleGroup className="menuIcons " />
              {isVerticalMenuCollapsed && (
                <>
                  <span className="menuText">People Mgmt</span>
                  <MdDoubleArrow
                    className={`arrowIcon ${rotate ? "rotate" : ""}`}
                  />
                </>
              )}
            </NavLink>

            {/* Sub Menu */}
            {isVerticalMenuCollapsed && (
              <ul
                className={`subMenuList mt-3 ${
                  verticalSubMenuName === "people" ? "active" : ""
                }`}
              >
                <li>
                  <NavLink
                    to={ROUTER.CUSTOMERS}
                    className={({ isActive }) =>
                      `subMenuItem ${isActive ? "activeSubMenu" : ""}`
                    }
                  >
                    <MdOutlineEmojiPeople className="subMenuIcons" />
                    <span className="menuText">Customers</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={ROUTER.DEALERS}
                    className={({ isActive }) =>
                      `subMenuItem ${isActive ? "activeSubMenu" : ""}`
                    }
                  >
                    <FaHandshake className="subMenuIcons" />
                    <span className="menuText">Dealers</span>
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </>
  );
});

export default VerticalMenu;
