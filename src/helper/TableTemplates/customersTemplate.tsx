import { FaEdit, FaRegEye } from "react-icons/fa";
import { ROUTER } from "../../Routes/NavigationRoute";
import type { transformedCustomerType } from "../../Type/Customers/customerType";
import { RenderButtonChildren } from "../HelperComponents/HelperComponent";
import { useNavigate } from "react-router-dom";
import {
  setIdToDelete,
  setIsBulkDelete,
  setShowDeleteConfirm,
} from "../../store/action";
import { MdDelete } from "react-icons/md";
import { useDispatch} from "react-redux";
import { IoReload } from "react-icons/io5";

export const customerNameBodyTemplate = (rowData: transformedCustomerType) => {
 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="gridTableTitle font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
      {rowData.name}
      <div className="gridTableTitleButtons space-x-2">
        {!rowData.isDeleted ? (
          <>
            <RenderButtonChildren
              functionName={(e) => {
                e.stopPropagation();
                navigate(`${ROUTER.CUSTOMER_VIEW}${rowData.id}`);
              }}
              className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="View Post"
            >
              <FaRegEye className="w-4 h-4" />
            </RenderButtonChildren>

            <RenderButtonChildren
              functionName={(e) => {
                e.stopPropagation();
                navigate(`${ROUTER.CUSTOMER_EDIT}${rowData.id}`);
              }}
              className="p-1  bg-green-100 hover:bg-green-200 text-green-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="Edit Post"
            >
              <FaEdit className="w-4 h-4" />
            </RenderButtonChildren>

            <RenderButtonChildren
              functionName={(e) => {
                e.stopPropagation();
                dispatch(setIdToDelete(rowData.id));
                dispatch(setIsBulkDelete(false));
                dispatch(setShowDeleteConfirm(true));
              }}
              className="p-1 bg-red-100 hover:bg-red-200 text-red-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
              title="Delete Post"
            >
              <MdDelete className="w-4 h-4" />
            </RenderButtonChildren>
          </>
        ) : (
          <RenderButtonChildren
            functionName={(e) => {
              e.stopPropagation();
            }}
            className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
            title="Restore Dealer"
          >
            <IoReload />
          </RenderButtonChildren>
        )}
      </div>
    </div>
  );
};

export const taxTypeBodyTemplate = (taxTypeId: any) => {
  let taxType;
  switch (taxTypeId) {
    case 1:
      taxType = "SGST + CGST";
      break;

    case 2:
      taxType = "IGST";
      break;

    case 3:
      taxType = "UTGST";
      break;

    default:
      taxType = "-";
  }
  return (
    <div className="font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
      {taxType}
    </div>
  );
};
