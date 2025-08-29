import React from "react";
import { IoCaretBack } from "react-icons/io5";
import { FaBackward } from "react-icons/fa6";
import { BiSolidRightArrow } from "react-icons/bi";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
import { RenderButtonChildren } from "../helper/HelperComponents/HelperComponent";
import type { PaginationProps } from "../Type/PaginationProps";

const handlePrevPage = (page: number, setPage: (page: number) => void) => {
  if (page > 1) setPage(page - 1);
};

const handleNextPage = (
  page: number,
  totalPages: number,
  setPage: (page: number) => void
) => {
  if (page < totalPages) setPage(page + 1);
};

const handleFirstPage = (setPage: (page: number) => void) => {
  setPage(1);
};

const handleLastPage = (
  totalPages: number,
  setPage: (page: number) => void
) => {
  setPage(totalPages);
};

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  limit,
  setLimit,
  setPage,
  totalPosts,
}) => {
  return (
    <div className="pagination-container">
      <div>
        <select
          className="limit-select"
          value={limit}
          onChange={(e) => {
            setLimit(parseInt(e.target.value));
            setPage(1);
          }}
        >
          <option value="5">5 per page</option>
          <option value="10">10 per page</option>
          <option value="15">15 per page</option>
          <option value="20">20 per page</option>
        </select>
      </div>
      <div>
        <span className="pagination-info">Total Posts : {totalPosts}</span>
      </div>
      <div>
        <RenderButtonChildren
          functionName={() => handleFirstPage(setPage)}
          disabled={page === 1}
          className={
            page === 1 ? "pagination-button-disabled" : "pagination-button"
          }
        >
          <FaBackward />
        </RenderButtonChildren>
        <RenderButtonChildren
          functionName={() => handlePrevPage(page, setPage)}
          disabled={page === 1}
          className={
            page === 1 ? "pagination-button-disabled" : "pagination-button"
          }
        >
          <IoCaretBack />
        </RenderButtonChildren>
        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>
        <RenderButtonChildren
          functionName={() => handleNextPage(page, totalPages, setPage)}
          disabled={page === totalPages}
          className={
            page === totalPages
              ? "pagination-button-disabled"
              : "pagination-button"
          }
        >
          <BiSolidRightArrow />
        </RenderButtonChildren>
        <RenderButtonChildren
          functionName={() => handleLastPage(totalPages, setPage)}
          disabled={page === totalPages}
          className={
            page === totalPages
              ? "pagination-button-disabled"
              : "pagination-button"
          }
        >
          <TbPlayerTrackNextFilled />
        </RenderButtonChildren>
      </div>
    </div>
  );
};

export default Pagination;
