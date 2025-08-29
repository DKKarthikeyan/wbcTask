import React, { useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchItems } from "./Items";
import { useInView } from "react-intersection-observer";

const ReactInfiniteQuery: React.FC = () => {
  const { inView, ref } = useInView();

  const { data, status, error, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["items"],
      queryFn: fetchItems,
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextPage,
    });

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  if (status === "pending") {
    return <div className="p-4">Loading initial data...</div>;
  }

  if (status === "error") {
    return (
      <div className="p-4 text-red-600">
        Error: {error instanceof Error ? error.message : "An error occurred"}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {data.pages.map((page) => {
        return (
          <ul key={page.currentPage}>
            {page.data.map((item) => {
              return (
                <li className="bg-blue-300 rounded-2xl p-2" key={item.id}>
                  {item.name}
                </li>
              );
            })}
          </ul>
        );
      })}

      <div ref={ref}>{isFetchingNextPage && "Fetching New Items..."}</div>
    </div>
  );
};

export default ReactInfiniteQuery;
