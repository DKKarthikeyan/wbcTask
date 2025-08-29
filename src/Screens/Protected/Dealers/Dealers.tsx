import React, { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../../store";

import {
  GridTable,
  RenderButtonChildren,
} from "../../../helper/HelperComponents/HelperComponent";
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
import CustomErrorModel from "../../../shared/CustomErrorModel";
import { createSelector } from "@reduxjs/toolkit";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { defaultFilter } from "../../../helper/HelperFunction/CommonHelperFunction";

import {
  initiateDealerFetch,
  initiateDeleteDealerItem,
  setDealerIdToDelete,
  setDealerIsBulkDelete,
  setDealerShowDeleteConfirm,
  setSelectedDealers,
  setSelectedDealerStatus,
} from "../../../store/action";
import type {
  DealerItem,
  DealerTableParams,
  transformedDealerType,
} from "../../../Type/Dealers/dealerType";
import type { filterParameter } from "../../../Type/type";
import { FilterMatchMode } from "primereact/api";
import { dealerColumns } from "../../../helper/HelperFunction/Dealer/Dealer";

const Dealers: React.FC = () => {
  const selectDealerState = (state: RootState) => state.dealerReducer;

  const [dealerTableParams, setDealerTableParams] = useState<DealerTableParams>(
    {
      currentPage: 0,
      rowsPerPage: 10,
      filters: {
        name: { value: null, matchMode: FilterMatchMode.CONTAINS },
        email: { value: null, matchMode: FilterMatchMode.CONTAINS },
        phoneNumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
      },
      sortField: "CreationTime",
      sortOrder: "desc",
    }
  );

  const selectDealerData = createSelector([selectDealerState], (dealer) => ({
    selectedDealers: dealer.selectedDealers,
    errorMsg: dealer.errorMsg,
    isTableLoading: dealer.isLoading,
    selectedStatus: dealer.selectedStatus,
    dealersResponse: dealer.dealerResponse,
    showDeleteConfirm: dealer.showDeleteConfirm,
    dealerIdToDelete: dealer.idToDelete,
    isBulkDelete: dealer.isBulkDelete,
  }));

  const {
    selectedStatus,
    selectedDealers,
    errorMsg ,
    isTableLoading,
    dealersResponse,
    showDeleteConfirm,
    dealerIdToDelete,
    isBulkDelete,
  } = useSelector(selectDealerData);

  const dispatch = useDispatch();

  const handleDeleteCancel = () => {
    dispatch(setDealerShowDeleteConfirm(false));
    dispatch(setDealerIdToDelete(null));
    dispatch(setDealerIsBulkDelete(false));
  };

  const handleDeleteDealer = async (id: number | null) => {
    if (isBulkDelete) {
      selectedDealers.forEach(async (dealer: transformedDealerType) => {
        await dispatch(initiateDeleteDealerItem(dealer.id));
      });
      dispatch(setSelectedDealers([]));
    } else if (id !== null) {
      await dispatch(initiateDeleteDealerItem(id));
    }
    handleDeleteCancel();
    dispatch(
      initiateDealerFetch({
        SkipCount:
          dealerTableParams.currentPage * dealerTableParams.rowsPerPage,
        MaxResultCount: dealerTableParams.rowsPerPage,
        Sorting: {
          key: dealerTableParams.sortField,
          order: dealerTableParams.sortOrder,
        },
        status: selectedStatus,
        filters: dealerTableParams.filters,
      })
    );
  };

  const handleClearFilter = () => {
    setDealerTableParams((prev) => ({
      ...prev,
      sortField: "CreationTime",
      sortOrder: "desc",
      filters: defaultFilter,
      currentPage: 0,
    }));
    dispatch(
      setSelectedDealerStatus({
        name: "Active",
        code: "&IsDeleted=false",
      })
    );
    dispatch(setSelectedDealers([]));
  };

  useEffect(() => {
    dispatch(
      initiateDealerFetch({
        SkipCount:
          dealerTableParams.currentPage * dealerTableParams.rowsPerPage,
        MaxResultCount: dealerTableParams.rowsPerPage,
        Sorting: {
          key: dealerTableParams.sortField,
          order: dealerTableParams.sortOrder,
        },
        status: selectedStatus,
        filters: dealerTableParams.filters,
      })
    );
  }, [
    dealerTableParams.currentPage,
    dealerTableParams.rowsPerPage,
    dealerTableParams.sortField,
    dealerTableParams.sortOrder,
    dealerTableParams.filters,
    selectedStatus,
  ]);

  const navigate = useNavigate();

  const transformedDealers = useMemo(() => {
    return Object.keys(dealersResponse).length > 0
      ? dealersResponse?.items?.map((dealer: DealerItem) => ({
          id: dealer.id,
          isDeleted: dealer.isDeleted,
          name: dealer.user.name,
          email: dealer.user.email,
          phoneNumber: dealer.user.phoneNumber,
          gstNumber: dealer.user.extraProperties.GstNumber || "-",
          permitFormRequired: dealer.permitFormRequired,
          creditAmount: dealer.creditAmount,
          isActive: dealer.user.isActive,
          sendSms: dealer.user.extraProperties.SendSms,
          sendEmail: dealer.user.extraProperties.SendEmail,
          sendWhatsapp: dealer.user.extraProperties.SendWhatsapp,
          feedbackRequired: dealer.feedbackRequired,
        }))
      : [];
  }, [dealersResponse]);

  const totalRecords = dealersResponse.totalCount || 0;

  const handlePageChange = (e: DataTablePageEvent) => {
    if (e.first !== undefined && e.rows !== undefined) {
      setDealerTableParams((prev) => ({
        ...prev,
        currentPage: Math.floor(e.first / e.rows),
        rowsPerPage: e.rows,
      }));
    }
  };

  const handleSort = (e: DataTableSortEvent) => {
    setDealerTableParams((prev) => {
      const defaultState = {
        ...prev,
        sortField: "CreationTime",
        sortOrder: "desc" as const,
      };
      if (!e.sortField) return defaultState;

      if (e.sortField === prev.sortField) {
        const nextOrder = prev.sortOrder === "asc" ? "desc" : "asc";
        return { ...prev, sortOrder: nextOrder };
      }

      return { ...prev, sortField: e.sortField, sortOrder: "asc" };
    });
  };

  const handleFilter = (e: DataTableFilterEvent) => {
    setDealerTableParams((prev) => {
      const updatedFilters: filterParameter = { ...prev.filters };
      if (e.filters) {
        const filterFields: (keyof filterParameter)[] = [
          "name",
          "email",
          "phoneNumber",
        ];

        filterFields.forEach((field) => {
          const filterMeta = e.filters[field];
          if (filterMeta && "value" in filterMeta) {
            updatedFilters[field] = {
              ...updatedFilters[field],
              value: filterMeta.value || null,
            };
          }
        });
      }
      return { ...prev, filters: updatedFilters, currentPage: 0 };
    });
  };

  return (
    <div className="customersWrap p-6">
      {errorMsg.length > 0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={false}
        />
      )}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        isBulkDelete={isBulkDelete}
        IdToDelete={dealerIdToDelete}
        handleDelete={handleDeleteDealer}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="dealer"
      />

      <div className="customerHeader flex items-center justify-between flex-wrap mb-2  ">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dealer List</h1>
          {selectedDealers.length > 0 && (
            <div className="flex flex-col mb-2 md:mb-0">
              <div>
                <span className="text-red-600 font-semibold text-sm">
                  {selectedDealers.length} Dealers selected
                </span>
              </div>
              <div className="flex justify-start gap-2">
                <RenderButtonChildren
                  onClick={() => {
                    dispatch(setDealerIdToDelete(null));
                    dispatch(setDealerIsBulkDelete(true));
                    dispatch(setDealerShowDeleteConfirm(true));
                  }}
                  className="bg-red-500 hover:bg-red-600 flex-center gap-1 text-white px-3 py-1 rounded-md shadow-md  transition duration-300 ease-in-out hover:scale-105 text-sm"
                >
                  <MdDelete className="w-4 h-4" /> Delete Selected
                </RenderButtonChildren>
                <RenderButtonChildren
                  onClick={() => {
                    dispatch(setSelectedDealers([]));
                  }}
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
              onClick={() => handleClearFilter()}
              className="p-2 bg-yellow-600 text-white  flex-center w-full gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-yellow-500 "
            >
              <LuFilterX className="text-xl" /> Clear Filters
            </RenderButtonChildren>
          </div>
          <div>
            <Dropdown
              value={selectedStatus}
              onChange={(e) => dispatch(setSelectedDealerStatus(e.value))}
              options={personStatus}
              optionLabel="name"
              className="w-full md:w-14rem"
            />
          </div>
          <div>
            <RenderButtonChildren
              onClick={() => {
                navigate(ROUTER.DEALER_CREATE);
              }}
              className="p-2  bg-cyan-600 text-white flex-center grow gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-cyan-500 "
            >
              <IoPersonAddOutline className="text-xl font-extrabold" /> Add
              Dealer
            </RenderButtonChildren>
          </div>
        </div>
      </div>

      <GridTable<transformedDealerType>
        data={transformedDealers}
        isTableLoading={isTableLoading}
        totalRecords={totalRecords}
        selectedItems={selectedDealers}
        onSelectionChange={(e) => {
          dispatch(setSelectedDealers(e.value));
        }}
        globalFilterFields={["name", "phoneNumber", "email"]}
        sortField={dealerTableParams.sortField}
        onSort={handleSort}
        sortOrder={dealerTableParams.sortOrder === "asc" ? 1 : -1}
        entries="Dealers"
        columns={dealerColumns as ColumnDef<transformedDealerType>[]}
        scrollable={true}
        scrollHeight="calc(100vh - 260px)"
        className="shadow-lg rounded-lg overflow-hidden"
        lazy={true}
        first={dealerTableParams.currentPage * dealerTableParams.rowsPerPage}
        rows={dealerTableParams.rowsPerPage}
        onPageChange={handlePageChange}
        filters={dealerTableParams.filters}
        onFilter={handleFilter}
      />
    </div>
  );
};

export default Dealers;
