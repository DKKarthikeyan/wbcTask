import React, { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   RenderLabelInput,
//   RenderLabelTextArea,
//   RenderButton,
//   RenderButtonChildren,
// } from "../../helper/HelperComponent";
import AXIOSSWITCH from "../../../Api/api";
import { useNavigate, useParams } from "react-router-dom";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FiPlus, FiSave, FiX } from "react-icons/fi";
import { MdOutlineArticle, MdOutlineComment } from "react-icons/md";
import CommentsModel from "../../../shared/CommentsModel";
const postSchema = z.object({
  title: z.string().min(3, "Title is required"),
  body: z.string().min(10, "Body is required"),
});

type PostFormType = z.infer<typeof postSchema>;

const CreateEditPost: React.FC = () => {
  const { postId, commentId } = useParams<{
    postId?: string;
    commentId?: string;
  }>();
  const navigate = useNavigate();
  const [bulkComments, setBulkComments] = useState<any[]>([]);
  const [originalComments, setOriginalComments] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<PostFormType>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const watchedTitle = watch("title");
  const watchedBody = watch("body");

  // Populate form if editing
  useEffect(() => {
    async function fetchData() {
      if (commentId && postId) {
        const [postRes, commentRes] = await Promise.all([
          AXIOSSWITCH("GET", `/posts/${postId}`),
          AXIOSSWITCH("GET", `/comments/${commentId}`),
        ]);
        const post = postRes.data;
        const comment = commentRes.data;
        reset({
          title: post.title || "",
          body: post.body || "",
        });
        setBulkComments([comment]);
        setOriginalComments([comment]);
      } else if (postId) {
        // Edit post: fetch post and all its comments
        const [postRes, commentsRes] = await Promise.all([
          AXIOSSWITCH("GET", `/posts/${postId}`),
          AXIOSSWITCH("GET", `/comments?postId=${postId}`),
        ]);
        const post = postRes.data;
        const comments = commentsRes.data;

        reset({
          title: post.title || "",
          body: post.body || "",
        });
        setBulkComments(comments);
        setOriginalComments(comments);
      } else {
        // Create mode: clear comments
        setBulkComments([]);
        setOriginalComments([]);
        reset({
          title: "",
          body: "",
        });
      }
    }
    fetchData();
  }, [postId, commentId, reset]);

  const validateAllCommentsRef = useRef<() => boolean>(() => true);

  const onSubmit: SubmitHandler<PostFormType> = async (data) => {
    if (bulkComments.length > 0 && !validateAllCommentsRef.current()) {
      showToast("Please fix errors in all comments.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      let postPayload = {
        title: data.title,
        body: data.body,
        date: new Date().toISOString(),
      };
      let newPostId = postId;
      if (postId) {
        // Edit mode
        await AXIOSSWITCH("PUT", `/posts/${postId}`, {
          ...postPayload,
          id: postId,
        });
        newPostId = postId;
        showToast("Post updated successfully!", "success");
      } else {
        // Create mode
        const postRes = await AXIOSSWITCH("POST", "/posts", {
          ...postPayload,
          id: Date.now().toString(),
        });
        const resData = postRes.data || {};
        newPostId = resData.id;
        showToast("Post created successfully!", "success");
      }

      // Handle comments for both create and edit modes
      if (!postId) {
        // Create mode: create new comments
        if (bulkComments.length > 0) {
          for (const comment of bulkComments) {
            await AXIOSSWITCH("POST", "/comments", {
              postId: newPostId,
              id: Date.now().toString() + Math.random().toString(36).slice(2),
              ...comment,
              date: new Date().toISOString(),
            });
          }
        }
      } else {
        // Edit mode: handle comment updates, creations, and deletions
        const currentCommentIds = bulkComments.map((c) => c.id).filter(Boolean);
        const originalCommentIds = originalComments
          .map((c) => c.id)
          .filter(Boolean);

        // Delete comments that were removed
        const commentsToDelete = originalCommentIds.filter(
          (id) => !currentCommentIds.includes(id)
        );
        for (const commentId of commentsToDelete) {
          await AXIOSSWITCH("DELETE", `/comments/${commentId}`);
        }

        // Update or create comments
        for (const comment of bulkComments) {
          if (comment.id) {
            // Update existing comment
            await AXIOSSWITCH("PUT", `/comments/${comment.id}`, {
              ...comment,
              postId: newPostId,
              date: new Date().toISOString(),
            });
          } else {
            // Create new comment
            await AXIOSSWITCH("POST", "/comments", {
              postId: newPostId,
              id: Date.now().toString() + Math.random().toString(36).slice(2),
              ...comment,
              date: new Date().toISOString(),
            });
          }
        }
      }
      reset();
      setBulkComments([]);
      navigate("/Home");
    } catch (err) {
      showToast(
        postId ? "Failed to update post" : "Failed to create post",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-2 px-8 ">
      {/* Header Section */}
      <div className="mb-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="p-3 rounded-xl bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-800 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
            aria-label="Back"
          >
            <IoMdArrowRoundBack className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#112D4E]">
              {postId ? "Edit Post" : "Create New Post"}
            </h1>
            <p className="text-[#3F72AF] text-lg">
              {postId
                ? "Update your existing post"
                : "Share your thoughts with the world"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Left: Post Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                <MdOutlineArticle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                Post Details
              </h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Title Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <div className="relative">
                  <input
                    {...register("title")}
                    type="text"
                    placeholder="Enter a compelling title..."
                    className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-200 ${
                      errors.title
                        ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                        : "border-gray-200 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 bg-gray-50 text-gray-900 placeholder-gray-500"
                    }`}
                  />
                  {watchedTitle && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          watchedTitle.length >= 3
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                      ></div>
                    </div>
                  )}
                </div>
                {errors.title && (
                  <p className="text-red-500 text-sm flex items-center space-x-1">
                    <FiX className="w-4 h-4" />
                    <span>{errors.title.message}</span>
                  </p>
                )}
              </div>

              {/* Body Textarea */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Content
                </label>
                <div className="relative">
                  <textarea
                    {...register("body")}
                    rows={8}
                    placeholder="Write your post content here..."
                    className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-200 resize-none ${
                      errors.body
                        ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                        : "border-gray-200 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 bg-gray-50 text-gray-900 placeholder-gray-500"
                    }`}
                  />
                  {watchedBody && (
                    <div className="absolute bottom-3 right-3">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          watchedBody.length >= 10
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {watchedBody.length}/10
                      </span>
                    </div>
                  )}
                </div>
                {errors.body && (
                  <p className="text-red-500 text-sm flex items-center space-x-1">
                    <FiX className="w-4 h-4" />
                    <span>{errors.body.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  isSubmitting
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:scale-105 hover:shadow-lg transform"
                } bg-gradient-to-r from-[#3F72AF] to-[#112D4E] text-white hover:shadow-xl`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    {postId ? (
                      <FiSave className="w-5 h-5" />
                    ) : (
                      <FiPlus className="w-5 h-5" />
                    )}
                    <span>{postId ? "Update Post" : "Create Post"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Comments Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-green-100 text-green-600">
                  <MdOutlineComment className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Comments
                  </h2>
                  <p className="text-sm text-gray-600">
                    {bulkComments.length} comment
                    {bulkComments.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              {/* Quick Stats */}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-1 rounded-lg bg-gray-50">
                  <p className="text-xs font-medium text-gray-600">
                    Total Comments
                  </p>
                  <p className="text-lg text-center font-bold text-gray-900">
                    {bulkComments.length}
                  </p>
                </div>
                <div className="p-1 rounded-lg bg-gray-50">
                  <p className="text-xs text-center font-medium text-gray-600">
                    Word Count
                  </p>
                  <p className="text-lg text-center  font-bold text-gray-900">
                    {watchedBody ? watchedBody.split(" ").length : 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <CommentsModel
                localMode={true}
                localComments={bulkComments}
                setLocalComments={setBulkComments}
                validateAllComments={validateAllCommentsRef}
                comments={[]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEditPost;
