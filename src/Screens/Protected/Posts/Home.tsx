import React, { useEffect, useState } from "react";
import type { postsType, commentsType } from "../../../Type/type";
import { useNavigate } from "react-router-dom";
import {
  GridTable,
  RenderButtonChildren,
} from "../../../helper/HelperComponents/HelperComponent";
import {
  getPostValidatedDate,
  showToast,
  truncateText,
} from "../../../helper/HelperFunction/helperFunction";
import { FaRegEye } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import AXIOSSWITCH from "../../../Api/api";
import LoaderModel from "../../../shared/LoaderModel";
import "primereact/resources/themes/lara-light-blue/theme.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store";
import CustomLoader from "../../../shared/CustomLoaderModel";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import { clearError } from "../../../store/action";
import { IoMdAddCircleOutline } from "react-icons/io";
import { MdCancel } from "react-icons/md";
import { setSelectedPosts } from "../../../store/Home/action";

const Home: React.FC = () => {
  const selectedPosts = useSelector(
    (state: RootState) => state.homeReducer.selectedPosts
  );

  const isLoading = useSelector(
    (state: RootState) => state.registerLoginUserDetails?.loading
  );
  const errorMsg = useSelector(
    (state: RootState) => state.homeReducer.errorMsg
  );
  const dispatch = useDispatch();
  const [posts, setPosts] = useState<postsType[]>([]);
  const [comments, setComments] = useState<commentsType[]>([]);
  const [isTableLoading, setIsTableLoading] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);
  const [postIdToDelete, setPostIdToDelete] = useState<number | string | null>(
    null
  );
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      setIsTableLoading(true);
      try {
        const [postsResponse, commentsResponse] = await Promise.all([
          AXIOSSWITCH("GET", "/posts"),
          AXIOSSWITCH("GET", "/comments"),
        ]);
        const getCommentCount = (postId: number | string) => {
          return commentsResponse.data.filter(
            (comment: commentsType) => comment.postId == postId
          ).length;
        };
        const allPosts = postsResponse.data || [];
        //Including Comment count in Posts
        const CommentIncludedPost = allPosts.map((post: postsType) => ({
          ...post,
          commentCount: getCommentCount(post.id),
        }));

        // Sort by date (latest first) before setting to state
        const processedPosts = getPostValidatedDate(CommentIncludedPost);
        const sortedPosts = processedPosts.sort((a, b) => {
          const dateA = new Date(a.originalDate || "");
          const dateB = new Date(b.originalDate || "");
          return dateB.getTime() - dateA.getTime(); // Latest first
        });
        setPosts(sortedPosts);
        setComments(commentsResponse.data);
      } catch (error: any) {
        showToast(`Error fetching posts: ${error.message}`, "error");
      } finally {
        setIsTableLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDeleteConfirm = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleDeletePost = async (postId: number | null) => {
    // Get the list of IDs to delete
    const idsToDelete = postId
      ? [postId]
      : selectedPosts.map((p: postsType) => p.id);

    // Track failed deletions
    const failedIds: (number | string)[] = [];

    for (const id of idsToDelete) {
      try {
        // Delete all comments related to this post
        const commentsResponse = await AXIOSSWITCH(
          "GET",
          `/comments?postId=${id}`
        );
        const comments = commentsResponse.data;

        await Promise.all(
          comments.map((comment: { id: number | string }) =>
            AXIOSSWITCH("DELETE", `/comments/${comment.id}`)
          )
        );

        // Delete the post itself
        await AXIOSSWITCH("DELETE", `/posts/${id}`);
      } catch (error: any) {
        failedIds.push(id);
      }
    }

    // Update the state with remaining posts
    const updatedPosts = posts.filter((post) => !idsToDelete.includes(post.id));
    const sortedUpdatedPosts = updatedPosts.sort((a, b) => {
      const dateA = new Date(a.originalDate || "");
      const dateB = new Date(b.originalDate || "");
      return dateB.getTime() - dateA.getTime();
    });

    setPosts(sortedUpdatedPosts);
    dispatch(setSelectedPosts([]));
    setShowDeleteConfirm(false);

    // Show appropriate toast message
    if (failedIds.length === 0) {
      showToast("Selected posts deleted successfully!", "success");
    } else if (failedIds.length < idsToDelete.length) {
      showToast("Some posts could not be deleted.", "info");
    } else {
      showToast("Failed to delete selected posts.", "error");
    }
  };

  const commentsBodyTemplate = (rowData: postsType) => {
    return (
      <div className="">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {rowData.commentCount}{" "}
          {rowData.commentCount === 1 ? "comment" : "comments"}
        </span>
      </div>
    );
  };

  const bodyTemplate = (rowData: postsType) => {
    return (
      <div className="text-gray-700 leading-relaxed">
        {truncateText(rowData.body, 30)}
      </div>
    );
  };

  const titleBodyTemplate = (rowData: postsType) => {
    return (
      <div className="gridTableTitle font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
        {rowData.title}

        <div className="gridTableTitleButtons space-x-2">
          <RenderButtonChildren
            functionName={(e) => {
              e.stopPropagation();
              navigate(`/posts/${rowData.id}`);
            }}
            className="p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
            title="View Post"
          >
            <FaRegEye className="w-4 h-4" />
          </RenderButtonChildren>

          <RenderButtonChildren
            functionName={(e) => {
              e.stopPropagation();
              navigate(`/post/${rowData.id}`);
            }}
            className="p-1  bg-green-100 hover:bg-green-200 text-green-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
            title="Edit Post"
          >
            <FaEdit className="w-4 h-4" />
          </RenderButtonChildren>

          <RenderButtonChildren
            functionName={(e) => {
              e.stopPropagation();
              setPostIdToDelete(rowData.id);
              handleDeleteConfirm();
            }}
            className="p-1 bg-red-100 hover:bg-red-200 text-red-600 transition-all duration-200 hover:scale-105 hover:shadow-md"
            title="Delete Post"
          >
            <MdDelete className="w-4 h-4" />
          </RenderButtonChildren>
        </div>
      </div>
    );
  };

  const dateBodyTemplate = (rowData: postsType) => {
    return (
      <div className="text-sm text-gray-500 font-medium">{rowData.date}</div>
    );
  };

  if (isLoading) {
    return <CustomLoader />;
  }
  if (errorMsg.length > 0) {
    return (
      <CustomErrorModel
        messages={errorMsg}
        onClose={() => dispatch(clearError())}
      />
    );
  }

  return (
    <div className="p-6 py-1">
      {/* Delete Confirm Modal */}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        IdToDelete={Number(postIdToDelete)}
        handleDelete={handleDeletePost}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="post"
      />

      {/* Header Section */}
      <div className=" px-4 mx-auto">
        <div className=" mt-2 flex flex-wrap justify-between items-center postDashboardHeader ">
          <div className="postDashboardHeader flex flex-col boxOne">
            <div>
              <h1 className="text-2xl font-bold text-[#112D4E] mb-2">
                Posts Dashboard
              </h1>
              <p className="text-[#3F72AF] text-sm">
                Manage and explore your posts with ease
              </p>
            </div>
            {selectedPosts.length > 0 && (
              <div className="flex flex-col">
                <div>
                  {" "}
                  <span className="text-red-600 font-semibold text-sm">
                    {selectedPosts.length} Posts selected
                  </span>
                </div>
                <div className="flex justify-start gap-2">
                  <RenderButtonChildren
                    onClick={() => {
                      setPostIdToDelete(
                        selectedPosts.map((post: postsType) => post.id)
                      );
                      setShowDeleteConfirm(true);
                    }}
                    className="bg-red-500 hover:bg-red-600 flex-center gap-1 text-white px-3 py-1 rounded-md text-sm"
                  >
                    <MdDelete className="w-4 h-4" /> Delete Selected
                  </RenderButtonChildren>
                  <RenderButtonChildren
                    onClick={() => dispatch(setSelectedPosts([]))}
                    className="bg-gray-500 hover:bg-gray-600 flex-center gap-1 text-white px-3 py-1 rounded-md text-sm"
                  >
                    <MdCancel className="w-4 h-4" /> Cancel
                  </RenderButtonChildren>
                </div>
              </div>
            )}
          </div>
          <div className="postDashboardHeader boxTwo">
            <div className="flex justify-end createPostButton ">
              <button
                onClick={() => navigate("/post")}
                className="flex-center gap-1 text-white rounded-2xl p-2 shadow-md transition  duration-300 ease-in-out hover:scale-105 "
              >
                Create Post <IoMdAddCircleOutline className="text-xl" />
              </button>
            </div>
            <div>
              {/* Stats Section */}
              {!isTableLoading && posts.length > 0 && (
                <div className="my-1.5 flex gap-4">
                  <div className="flex flex-wrap justify-center items-center gap-1 md:gap-3 bg-white rounded-xl p-2 shadow-md border border-gray-100">
                    <div className=" rounded-lg bg-blue-100">
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-600">
                        Total Posts
                      </p>
                      <p className="text-md  font-bold text-[#112D4E]">
                        {posts.length}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center items-center  gap-1 md:gap-3 bg-white rounded-xl p-2 shadow-md border border-gray-100">
                    <div className=" rounded-lg bg-green-100">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-600">
                        Total Comments
                      </p>
                      <p className="text-md font-bold text-[#112D4E]">
                        {comments.length}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center items-center  gap-1 md:gap-3 bg-white rounded-xl p-2 shadow-md border border-gray-100">
                    <div className=" rounded-lg bg-purple-100">
                      <svg
                        className="w-5 h-5 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="text-center pb-1">
                      <p className="text-sm  font-medium text-gray-600">
                        Latest Post
                      </p>
                      <p className="text-sm font-bold text-[#112D4E]">
                        {posts.length > 0 ? posts[0].date : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isTableLoading && (
          <div className="flex justify-center items-center py-12">
            <LoaderModel />
          </div>
        )}

        {/* Data Table */}
        {!isTableLoading && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <GridTable<postsType>
              data={posts}
              globalFilterFields={["title", "body", "originalDate"]}
              selectedItems={selectedPosts}
              onSelectionChange={(e) => dispatch(setSelectedPosts(e.value))}
              sortField="sortDate"
              sortOrder={-1}
              entries="Posts"
              onRowClick={(e) => navigate(`/posts/${e.data.id}`)}
              totalRecords={posts.length}
              columns={[
                {
                  field: "title",
                  header: "Title",
                  filter: true,
                  filterPlaceholder: "Search by title",
                  sortable: true,
                  style: { minWidth: "330px" },

                  body: titleBodyTemplate,
                  headerClassName:
                    "bg-[#F9F7F7] text-[#112D4E] font-semibold border-b border-gray-200",
                },
                {
                  field: "body",
                  header: "Content",
                  filter: true,
                  filterPlaceholder: "Search by content",
                  sortable: true,
                  body: bodyTemplate,
                  headerClassName:
                    "bg-[#F9F7F7] text-[#112D4E] font-semibold border-b border-gray-200",
                },
                {
                  field: "commentCount",
                  header: "Comments",
                  sortable: true,
                  body: commentsBodyTemplate,
                  headerClassName:
                    "bg-[#F9F7F7] text-[#112D4E] font-semibold border-b border-gray-200",
                },
                {
                  field: "originalDate",
                  header: "Date",
                  sortable: true,
                  body: dateBodyTemplate,
                  filterField: "originalDate",
                  dataType: "date",
                  headerClassName:
                    "bg-[#F9F7F7] text-[#112D4E] font-semibold border-b border-gray-200",
                },
              ]}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
