import React from "react";
import { GiAmericanShield } from "react-icons/gi";
import { IoCreateOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { FaPeopleGroup } from "react-icons/fa6";
import { MdDoubleArrow } from "react-icons/md";
import { MdOutlineEmojiPeople } from "react-icons/md";
import { Link } from "react-router-dom";
import type { RootState } from "../store";
import { toggleVerticalSubMenu } from "../store/Menu/action";
import { Tooltip } from "primereact/tooltip";
import type { MenuItem } from "../Type/Menu/menuType";

const VerticalMenu: React.FC = () => {
  const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );
  const verticalSubMenuName = useSelector(
    (state: RootState) => state.menuReducer.verticalSubMenuName
  );
  const dispatch = useDispatch();

  const VerticalMenuLI: MenuItem[] = [
    {
      className: "verticalMenu listItemsPost",
      tooltip: "Post",
      position: "right",
      icon: <IoCreateOutline className="menuIcons" />,
      text: "Posts",
      link: "/home"
    },
    {
      className: "mt-4 verticalMenu listItemsPeopleMgmt",
      tooltip: "People Management",
      position: "right",
      icon: <FaPeopleGroup className="menuIcons" />,
      text: "People Mgmt",
      onClick: () => dispatch(toggleVerticalSubMenu("people")),
      submenu: [
        {
          icon: <MdOutlineEmojiPeople className="subMenuIcons" />,
          text: "Customers",
          link: "/customers"
        }
      ]
    }
  ];

  return (
    <>
      <Tooltip target={`${!isVerticalMenuCollapsed ? ".listItemsPost" : ""}`} />
      <Tooltip target={`${!isVerticalMenuCollapsed ? ".listItemsPeopleMgmt" : ""}`} />
      <div
        className={`verticalMenu verticalMenuWrap ${
          isVerticalMenuCollapsed ? "CollapsedVerticalMenuWrap" : ""
        }`}
      >
        <div className="verticalMenu brand mt-4.5 pb-2 lg:pb-3">
          <GiAmericanShield className="menuIcons" />
          {isVerticalMenuCollapsed && <span className="menuText">POSTERR</span>}
        </div>

        <ul className="verticalMenu menuList py-2">
          {VerticalMenuLI.map((item, index) => (
            <li
              key={index}
              className={item.className}
              data-pr-tooltip={item.tooltip}
              data-pr-position={item.position}
              onClick={item.onClick}
            >
              <Link
                to={item.link ?? ""}
                onClick={(e) => {
                  if (!item.link) e.preventDefault();
                }}
              >
                {item.icon}
                {isVerticalMenuCollapsed && (
                  <>
                    <span className="menuText">{item.text}</span>
                    {item.submenu && (
                      <MdDoubleArrow
                        className={`arrowIcon ${
                          verticalSubMenuName === "people" ? "rotate" : ""
                        }`}
                      />
                    )}
                  </>
                )}
              </Link>
              {isVerticalMenuCollapsed && item.submenu && verticalSubMenuName === "people" && (
                <ul className="subMenuList mt-3 active">
                  {item.submenu.map((sub, subIdx) => (
                    <li key={subIdx}>
                      <Link to={sub.link}>
                        {sub.icon}
                        <span className="menuText">{sub.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default VerticalMenu;
