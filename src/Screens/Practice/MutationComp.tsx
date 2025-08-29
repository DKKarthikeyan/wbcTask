import {
  useIsFetching,
  useIsMutating,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import React from "react";
import { axiosInstance } from "../../Api/api";

const MutationComp: React.FC = () => {
  const isAllFetching = useIsFetching({ predicate: (query) => !!query });
  const isAllMutating = useIsMutating();

  const getPostData = () => {
    return useQuery({
      queryKey: ["posts"],
      queryFn: async () => {
        const response = await axiosInstance.get("/posts");
        return response.data;
      },
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      enabled: false,
      meta: { silent: true },
    });
  };

  const postPostData = () => {
    return useMutation({
      mutationKey: ["postmutate"],
      mutationFn: async (post: any) => {
        try {
          const response = await fetch("http://localhost:3000/posts", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(post),
          });
          return response.json();
        } catch (error) {
          console.error("Mutation error:", error);
          throw error;
        }
      },
      onSuccess: () => {
        console.log("silent success");
      },
    });
  };

  const { data: posts, refetch: fetchThePost } = getPostData();
  const { mutate: postDetail } = postPostData();

  if (isAllFetching || isAllMutating) {
    return <div className="flex-center">Loading...</div>;
  }

  const postData = {
    id: "14",
    userid: "1753687943007",
    title: "DK post",
    body: "Flees and accuses pains prefer soft pleasures\nnot pain not makes\nwho pains troubles blessed\nwith pleasures all sits light",
    date: "2024-02-28T15:10:00Z",
  };

  return (
    <div className="">
      <h1 className="text-center text-2xl pt-2">Title of posts</h1>
      <ul className="flex flex-col items-center gap-2">
        {posts?.map((post: any, index: number) => {
          return (
            <li key={index}>
              {index + 1}.{post.title}
            </li>
          );
        })}
      </ul>
      <div className="flex-center gap-4">
        <button
          type="button"
          className="bg-green-500 text-white p-2 rounded-2xl mt-4"
          onClick={() => {
            fetchThePost();
          }}
        >
          Fetch the post Data
        </button>
        <button
          type="button"
          className="bg-amber-950 text-white p-2 rounded-2xl mt-4"
          onClick={(e) => {
            console.log(e);

            postDetail(postData, {
              onSuccess(data, variables, context) {
                console.log(data, variables, context);
                e.preventDefault();
              },
            });
          }}
        >
          Post the post Data
        </button>
      </div>
    </div>
  );
};

export default MutationComp;
