import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../../store";
import {
  GridTable,
  RenderButtonChildren,
} from "../../../helper/HelperComponents/HelperComponent";
import type { ColumnDef } from "../../../Type/HelperComponents/gridTable";
import { LuFilterX } from "react-icons/lu";
import { IoPersonAddOutline } from "react-icons/io5";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { defaultFilter } from "../../../helper/HelperFunction/CommonHelperFunction";
import type { transformedUserTableType } from "../../../Type/Users/userType";
import {
  usercolumns,
  userStatus,
} from "../../../helper/HelperFunction/Users/userFunction";
import {
  setSelectedUserStatus,
  setShowUserDeleteConfirm,
  setUserFilter,
  setUserIdToDelete,
} from "../../../store/action";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import CustomLoader from "../../../shared/CustomLoaderModel";
import type { DataTable } from "primereact/datatable";
import { Dropdown } from "primereact/dropdown";

import { RiFileExcel2Fill } from "react-icons/ri";
import ExportPDF from "../../../shared/ExportPDF";
import { ExportCSV } from "../../../shared/ExportCSV";
import {
  useDeleteUserDetails,
  useGetUserTableDetails,
  useRestoreUserDetails,
} from "../../../Hooks/Users/usersTableHook";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import { useCombinedStatus } from "../../../helper/HelperFunction/helperFunction";
import { apiServices } from "../../../Api/api";

const Users: React.FC = () => {
  const filters = useSelector((state: RootState) => state.userReducer.filter);
  const selectedStatus = useSelector(
    (state: RootState) => state.userReducer.selectedStatus
  );
  const userIdToDelete = useSelector(
    (state: RootState) => state.userReducer.idToDelete
  );
  const userIdToRestore = useSelector(
    (state: RootState) => state.userReducer.idToRestore
  );
  const showDeleteConfirm = useSelector(
    (state: RootState) => state.userReducer.showDeleteConfirm
  );
  const {
    data: users,
    isPending: userTablePending,
    isError,
    error,
    refetch: refetchUsers,
  } = useGetUserTableDetails(selectedStatus);

  const {
    mutate: deleteUser,
    isPending: deleteUserPending,
    isError: isDeleteUserError,
    error: deleteUserError,
  } = useDeleteUserDetails();

  const {
    mutate: restoreUser,
    isPending: restoreUserPending,
    isError: isRestoreUserError,
    error: restoreUserError,
  } = useRestoreUserDetails();

  const {
    isLoading: globalLoader,
    isError: globalError,
    error: globalErrorMsg,
  } = useCombinedStatus(
    { isLoading: userTablePending, isError, error },
    {
      isLoading: deleteUserPending,
      isError: isDeleteUserError,
      error: deleteUserError,
    },
    {
      isLoading: restoreUserPending,
      isError: isRestoreUserError,
      error: restoreUserError,
    }
  );
  const dt = useRef<DataTable<transformedUserTableType[]>>(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const exportColumns = usercolumns.map((col) => ({
    title: col.header,
    dataKey: col.field,
  }));

  const handleDeleteUser = async (id: number | null) => {
    if (id !== null) {
      deleteUser(id);
    }
    handleDeleteCancel();
  };

  const handleDeleteCancel = () => {
    dispatch(setShowUserDeleteConfirm(false));
    dispatch(setUserIdToDelete(null));
  };

  useEffect(() => {
    refetchUsers();
  }, [selectedStatus]);
  useEffect(() => {
    if (userIdToRestore) {
      restoreUser(userIdToRestore);
    }
  }, [userIdToRestore]);


  return (
    <div className="customersWrap p-6">
      {globalLoader && <CustomLoader />}
      {globalError && (
        <CustomErrorModel messages={[globalErrorMsg.message]} onClose={false} />
      )}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        isBulkDelete={false}
        IdToDelete={userIdToDelete}
        handleDelete={handleDeleteUser}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="user"
      />

      <div className="customerHeader flex items-center justify-between flex-wrap mb-2  ">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users List</h1>
        </div>

        <div className="flex-center gap-3">
          <div>
            <ExportPDF
              exportColumns={exportColumns}
              data={users}
              exportName="Users"
            />
          </div>

          <div>
            <RenderButtonChildren
              onClick={() => ExportCSV({ dt: dt, fileName: "Users" })}
              className="p-2 bg-green-600 text-white  flex-center w-full gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-green-500 "
            >
              <RiFileExcel2Fill className="text-xl" />
            </RenderButtonChildren>
          </div>

          <div>
            <RenderButtonChildren
              onClick={() => {
                dispatch(setUserFilter(defaultFilter));
                dispatch(
                  setSelectedUserStatus({
                    name: "Active",
                    code: "isDeleted=false",
                  })
                );
              }}
              className="p-2 bg-yellow-600 text-white  flex-center w-full gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-yellow-500 "
            >
              <LuFilterX className="text-xl" /> Clear Filters
            </RenderButtonChildren>
          </div>
          <div>
            <Dropdown
              value={selectedStatus}
              onChange={(e) => {
                dispatch(setSelectedUserStatus(e.value));
              }}
              options={userStatus}
              optionLabel="name"
              className="w-full md:w-14rem"
            />
          </div>
          <div>
            <RenderButtonChildren
              onClick={() => {
                navigate(ROUTER.USERS_CREATE);
              }}
              className="p-2  bg-cyan-600 text-white flex-center grow gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-cyan-500 "
            >
              <IoPersonAddOutline className="text-xl font-extrabold" /> Add User
            </RenderButtonChildren>
          </div>
        </div>
      </div>

      <GridTable<transformedUserTableType>
        refdt={dt}
        data={users}
        globalFilterFields={["name", "phoneNumber", "email"]}
        onFilter={(e) => dispatch(setUserFilter(e.filters))}
        filters={filters}
        sortField="sortDate"
        sortOrder={-1}
        headerSelectCheckBox={false}
        entries="Users"
        onRowClick={(e) => navigate(`${ROUTER.USERS_VIEW}${e.data.id}`)}
        columns={usercolumns as ColumnDef<transformedUserTableType>[]}
        totalRecords={users?.length}
      />
    </div>
  );
};

export default Users;
