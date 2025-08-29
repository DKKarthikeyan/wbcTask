import { useSelector } from "react-redux";
import type { RootState } from "../store";


const FooterModel = () => {
      const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );
  return (
    <div className={`footerModelWrap ${
        isVerticalMenuCollapsed ? "collapsedfooterModelWrap" : ""
      }`}>
        <p className='footerModelText'>
            2025 <span className='copyRight'>&#169;</span> Posterr. All Rights Reserved

        </p>
    </div>
  )
}

export default FooterModel