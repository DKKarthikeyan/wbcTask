import { useRef, useEffect } from "react";
import { Outlet } from "react-router-dom";
import HeaderModel from "./HeaderModel";
import ProtectedRoute from "./ProtectedRoute";
import VerticalMenu from "./VerticalMenu";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import FooterModel from "./FooterModel";
import { toggleVerticalMenu } from "../store/Menu/action";

const ProtectedLayout = () => {
  const dispatch = useDispatch();
  const verticalMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {

      if (
        isVerticalMenuCollapsed &&
        verticalMenuRef.current &&
        headerRef.current &&
        !verticalMenuRef.current.contains(event.target as Node) &&
        !headerRef.current.contains(event.target as Node)
      ) {
        dispatch(toggleVerticalMenu());
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isVerticalMenuCollapsed, dispatch]);

  return (
    <>
      <VerticalMenu ref={verticalMenuRef} />
      <HeaderModel ref={headerRef} />
      <main
        className={`widthAdjust ${
          isVerticalMenuCollapsed
            ? " collapsedWidthAdjust mediumDeviceBlackOverlay"
            : ""
        }`}
      >
        <ProtectedRoute>
          <Outlet />
        </ProtectedRoute>
      </main>
      <FooterModel />
    </>
  );
};

export default ProtectedLayout;
