import { FaEdit, FaRegEye } from "react-icons/fa";
import { ROUTER } from "../../Routes/NavigationRoute";
import { RenderButtonChildren } from "../HelperComponents/HelperComponent";
import { useNavigate } from "react-router-dom";
import { IoReload } from "react-icons/io5";
import { useDispatch } from "react-redux";
import {
  setShowUserDeleteConfirm,
  setUserIdToDelete,
  setUserIdToRestore,
} from "../../store/action";
import { MdDelete } from "react-icons/md";

export const userNameBodyTemplate = (rowData: any) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="gridTableTitle font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
      {rowData.name}
      <div className="gridTableTitleButtons space-x-2">
        {!rowData.isDeleted ? (
          <>
            <RenderButtonChildren
              type="button"
              functionName={(e) => {
                e.stopPropagation();
                navigate(`${ROUTER.USERS_VIEW}${rowData.id}`);
              }}
              className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="View User"
            >
              <FaRegEye className="w-4 h-4" />
            </RenderButtonChildren>

            <RenderButtonChildren
              type="button"
              functionName={(e) => {
                e.stopPropagation();
                navigate(`${ROUTER.USERS_EDIT}${rowData.id}`);
              }}
              className="p-1  bg-green-100 hover:bg-green-200 text-green-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="Edit User"
            >
              <FaEdit className="w-4 h-4" />
            </RenderButtonChildren>
            <RenderButtonChildren
              type="button"
              functionName={(e) => {
                e.stopPropagation();
                dispatch(setUserIdToDelete(rowData.id));
                dispatch(setShowUserDeleteConfirm(true));
              }}
              className="p-1 bg-red-100 hover:bg-red-200 text-red-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="Delete Dealer"
            >
              <MdDelete className="w-4 h-4" />
            </RenderButtonChildren>
          </>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(setUserIdToRestore(rowData.id));
            }}
            className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
            title="Restore Dealer"
          >
            <IoReload />
          </button>
          //  <RenderButtonChildren
          //  type="button"
          //     functionName={(e) => {
          //       e.stopPropagation();
          //       dispatch(setUserIdToRestore(rowData.id));
          //     }}
          //   className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
          //   title="Restore Dealer"
          // >
          //   <IoReload />
          // </RenderButtonChildren>
        )}
      </div>
    </div>
  );
};
