import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../../store";
import {
  clearCustomerError,
  initiateCustomerFetch,
  initiateDeleteCustomerItem,
  setCurrentPage,
  setFilters,
  setIdToDelete,
  setIsBulkDelete,
  setRowsPerPage,
  setSelectedCustomers,
  setSelectedStatus,
  setShowDeleteConfirm,
  setSortField,
  setSortOrder,
} from "../../../store/Customers/action";
import {
  GridTable,
  RenderButtonChildren,
} from "../../../helper/HelperComponents/HelperComponent";
import type {
  CustomerItem,
  transformedCustomerType,
} from "../../../Type/Customers/customerType";
import type { ColumnDef } from "../../../Type/HelperComponents/gridTable";
import { LuFilterX } from "react-icons/lu";
import type {
  DataTablePageEvent,
  DataTableFilterEvent,
  DataTableSortEvent,
} from "primereact/datatable";
import { IoPersonAddOutline } from "react-icons/io5";
import { personStatus } from "../../../helper/HelperFunction/CommonHelperFunction";
import { MdCancel, MdDelete } from "react-icons/md";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import { Dropdown } from "primereact/dropdown";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import { createSelector } from "@reduxjs/toolkit";
import { ROUTER } from "../../../Routes/NavigationRoute";
import type { filterParameter } from "../../../Type/type";
import { defaultFilter } from "../../../helper/HelperFunction/CommonHelperFunction";
import { Customercolumns } from "../../../helper/HelperFunction/Customer";


const Customers: React.FC = () => {


  const selectCustomerState = (state: RootState) => state.customerReducer;

  const selectCustomerData = createSelector(
    [selectCustomerState],
    (customer) => ({
      errorMsg: customer.errorMsg,
      isTableLoading: customer.isLoading,
      customersResponse: customer.customerResponse,
      selectedCustomers: customer.selectedCustomers,
      currentPage: customer.currentPage,
      rowsPerPage: customer.rowsPerPage,
      filters: customer.filters,
      sortField: customer.sortField,
      sortOrder: customer.sortOrder,
      selectedStatus: customer.selectedStatus,
      showDeleteConfirm: customer.showDeleteConfirm,
      customerIdToDelete: customer.idToDelete,
      isBulkDelete: customer.isBulkDelete,
    })
  );

  const {
    errorMsg,
    isTableLoading,
    customersResponse,
    selectedCustomers,
    currentPage,
    rowsPerPage,
    filters,
    sortField,
    sortOrder,
    selectedStatus,
    showDeleteConfirm,
    customerIdToDelete,
    isBulkDelete,
  } = useSelector(selectCustomerData);

  const dispatch = useDispatch();

  const handleDeleteConfirm = () => {
    dispatch(setShowDeleteConfirm(true));
  };

  const handleDeleteCancel = () => {
    dispatch(setShowDeleteConfirm(false));
    dispatch(setIdToDelete(null));
    dispatch(setIsBulkDelete(false));
  };

  const handleDeleteCustomer = async (id: number | null) => {
    if (isBulkDelete) {
      selectedCustomers.forEach(async (customer: transformedCustomerType) => {
        await dispatch(initiateDeleteCustomerItem(customer.id));
      });
      dispatch(setSelectedCustomers([]));
    } else if (id !== null) {
      await dispatch(initiateDeleteCustomerItem(id));
    }
    handleDeleteCancel();
    dispatch(
      initiateCustomerFetch({
        SkipCount: currentPage * rowsPerPage,
        MaxResultCount: rowsPerPage,
        Sorting: { key: sortField, order: sortOrder },
        status: selectedStatus,
        filters,
      })
    );
    showToast("Customers Deleted Successfully", "success");
  };

  useEffect(() => {
    dispatch(
      initiateCustomerFetch({
        SkipCount: currentPage * rowsPerPage,
        MaxResultCount: rowsPerPage,
        Sorting: { key: sortField, order: sortOrder },
        status: selectedStatus,
        filters,
      })
    );
  }, [
    dispatch,
    currentPage,
    rowsPerPage,
    filters,
    sortField,
    sortOrder,
    selectedStatus,
  ]);

  const navigate = useNavigate();

  const transformedCustomers =
    Object.keys(customersResponse).length > 0
      ? customersResponse?.items?.map((customer: CustomerItem) => ({
          id: customer.id,
          isDeleted: customer.isDeleted,
          name: customer.user.name,
          email: customer.user.email,
          phoneNumber: customer.user.phoneNumber,
          gstNumber: customer.user.extraProperties.GstNumber || "-",
          taxTypeId: customer.taxTypeId || "",
          isActive: customer.user.isActive,
          sendSms: customer.user.extraProperties.SendSms,
          sendEmail: customer.user.extraProperties.SendEmail,
          sendWhatsapp: customer.user.extraProperties.SendWhatsapp,
        }))
      : [];

  const totalRecords = customersResponse.totalCount || 0;

  const handlePageChange = (e: DataTablePageEvent) => {
    if (e.first !== undefined && e.rows !== undefined) {
      dispatch(setCurrentPage(Math.floor(e.first / e.rows)));
      dispatch(setRowsPerPage(e.rows));
    }
  };

  const handleSort = (e: DataTableSortEvent) => {
    if (e.sortField) {
      if (e.sortField === sortField) {
        if (sortOrder === "desc" && sortField == "CreationTime") {
          dispatch(setSortOrder("asc"));
        }

        if (sortOrder === "asc" && sortField != "CreationTime") {
          dispatch(setSortOrder("desc"));
        }
      } else {
        dispatch(setSortField(e.sortField));
        dispatch(setSortOrder("asc"));
      }
    } else {
      dispatch(setSortOrder("desc"));
      dispatch(setSortField("CreationTime"));
    }
  };

  const handleFilter = (e: DataTableFilterEvent) => {
    const newFilters: filterParameter = { ...filters };

    if (e.filters) {
      const filterFields: (keyof filterParameter)[] = [
        "name",
        "email",
        "phoneNumber",
      ];

      filterFields.forEach((field) => {
        const filterMeta = e.filters[field];
        if (filterMeta && "value" in filterMeta) {
          newFilters[field] = {
            ...newFilters[field],
            value: filterMeta.value || null,
          };
        }
      });
    }
    dispatch(setFilters(newFilters));
    dispatch(setCurrentPage(0));
  };



  return (
    <div className="customersWrap p-6">
      {errorMsg.length > 0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={() => dispatch(clearCustomerError())}
        />
      )}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        isBulkDelete={isBulkDelete}
        IdToDelete={customerIdToDelete}
        handleDelete={handleDeleteCustomer}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="customer"
      />

      <div className="customerHeader flex items-center justify-between flex-wrap mb-2  ">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer List</h1>
          {selectedCustomers.length > 0 && (
            <div className="flex flex-col mb-2 md:mb-0">
              <div>
                <span className="text-red-600 font-semibold text-sm">
                  {selectedCustomers.length} Customers selected
                </span>
              </div>
              <div className="flex justify-start gap-2">
                <RenderButtonChildren
                  onClick={() => {
                    dispatch(setIdToDelete(null));
                    dispatch(setIsBulkDelete(true));
                    handleDeleteConfirm();
                  }}
                  className="bg-red-500 hover:bg-red-600 flex-center gap-1 text-white px-3 py-1 rounded-md shadow-md  transition duration-300 ease-in-out hover:scale-105 text-sm"
                >
                  <MdDelete className="w-4 h-4" /> Delete Selected
                </RenderButtonChildren>
                <RenderButtonChildren
                  onClick={() => dispatch(setSelectedCustomers([]))}
                  className="bg-gray-500 hover:bg-gray-600 flex-center gap-1 shadow-md  transition duration-300 ease-in-out hover:scale-105 text-white px-3 py-1 rounded-md text-sm"
                >
                  <MdCancel className="w-4 h-4" /> Cancel
                </RenderButtonChildren>
              </div>
            </div>
          )}
        </div>

        <div className="flex-center gap-3">
          <div>
            <RenderButtonChildren
              onClick={() => {
                dispatch(setSortField("CreationTime"));
                dispatch(setSortOrder("desc"));
                dispatch(setFilters(defaultFilter));
                dispatch(setSelectedStatus({ name: "Active", code: "&IsDeleted=false" }));
                dispatch(setSelectedCustomers([]));
              }}
              className="p-2 bg-yellow-600 text-white  flex-center w-full gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-yellow-500 "
            >
              <LuFilterX className="text-xl" /> Clear Filters
            </RenderButtonChildren>
          </div>
          <div>
            <Dropdown
              value={selectedStatus}
              onChange={(e) => dispatch(setSelectedStatus(e.value))}
              options={personStatus}
              optionLabel="name"
              className="w-full md:w-14rem"
            />
          </div>
          <div>
            <RenderButtonChildren
              onClick={() => {
                navigate(ROUTER.CUSTOMER_CREATE);
              }}
              className="p-2  bg-cyan-600 text-white flex-center grow gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-cyan-500 "
            >
              <IoPersonAddOutline className="text-xl font-extrabold" /> Add
              Customer
            </RenderButtonChildren>
          </div>
        </div>
      </div>

      <GridTable<transformedCustomerType>
        data={transformedCustomers}
        isTableLoading={isTableLoading}
        totalRecords={totalRecords}
        selectedItems={selectedCustomers}
        onSelectionChange={(e) => dispatch(setSelectedCustomers(e.value))}
        globalFilterFields={["name", "phoneNumber","email"]}
        sortField={sortField}
        onSort={handleSort}
        sortOrder={sortOrder === "asc" ? 1 : -1}
        entries="Customers"
        columns={Customercolumns as ColumnDef<transformedCustomerType>[]}
        scrollable={true}
        scrollHeight="calc(100vh - 260px)"
        className="shadow-lg rounded-lg overflow-hidden"
        lazy={true}
        first={currentPage * rowsPerPage}
        rows={rowsPerPage}
        onPageChange={handlePageChange}
        filters={filters}
        onFilter={handleFilter}
      />
    </div>
  );
};

export default Customers;
