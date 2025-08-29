import React, { useState, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FiPlus,
  FiX,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiClock,
} from "react-icons/fi";
import AXIOSSWITCH from "../Api/api";
import { showToast } from "../helper/HelperFunction/helperFunction";

const commentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  body: z.string().min(5, "Comment must be at least 5 characters"),
});

type CommentFormType = z.infer<typeof commentSchema>;

interface CommentsModelProps {
  localMode?: boolean;
  localComments?: any[];
  setLocalComments?: (comments: any[]) => void;
  validateAllComments?: React.MutableRefObject<() => boolean>;
  comments?: any[];
  setComments?: (comments: any[]) => void;
  isFromPost?: boolean;
  postId?: string;
  refreshComments?: () => Promise<void>;
}

const CommentsModel: React.FC<CommentsModelProps> = ({
  localMode = false,
  localComments = [],
  setLocalComments,
  validateAllComments,
  comments = [],
  setComments,
}) => {
  const [isAddingComment, setIsAddingComment] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<CommentFormType>({
    name: "",
    email: "",
    body: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<CommentFormType>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      name: "",
      email: "",
      body: "",
    },
  });

  const watchedName = watch("name");
  const watchedEmail = watch("email");
  const watchedBody = watch("body");

  const currentComments = localMode ? localComments : comments;
  const setCurrentComments = localMode ? setLocalComments : setComments;

  const validateAllLocalComments = () => {
    if (!currentComments || currentComments.length === 0) return true;

    const invalidComments = currentComments.filter(
      (comment) => !comment.name || !comment.email || !comment.body
    );

    if (invalidComments.length > 0) {
      showToast("Please fill in all comment fields", "error");
      return false;
    }

    return true;
  };

  useEffect(() => {
    if (validateAllComments) {
      validateAllComments.current = validateAllLocalComments;
    }
  }, [currentComments, validateAllComments]);

  const handleCommentSubmit: SubmitHandler<CommentFormType> = async (data) => {
    if (localMode) {
      // Local mode: add to local comments
      const newComment = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        ...data,
        date: new Date().toISOString(),
      };
      setCurrentComments?.([...currentComments, newComment]);
      reset();
      setIsAddingComment(false);
      showToast("Comment added successfully!", "success");
    } else {
      // API mode: submit to server
      try {
        const response = await AXIOSSWITCH("POST", "/comments", {
          id: Date.now().toString() + Math.random().toString(36).slice(2),
          ...data,
          date: new Date().toISOString(),
        });

        const newComment = response.data;
        setComments?.([...comments, newComment]);
        reset();
        setIsAddingComment(false);
        showToast("Comment added successfully!", "success");
      } catch (error: any) {
        showToast(`Error adding comment: ${error.message}`, "error");
      }
    }
  };

  const handleCommentDelete = async (commentId: string) => {
    if (localMode) {
      // Local mode: remove from local comments
      const updatedComments = currentComments.filter(
        (comment) => comment.id !== commentId
      );
      setCurrentComments?.(updatedComments);
      showToast("Comment deleted successfully!", "success");
    } else {
      // API mode: delete from server
      try {
        await AXIOSSWITCH("DELETE", `/comments/${commentId}`);
        const updatedComments = comments.filter(
          (comment) => comment.id !== commentId
        );
        setComments?.(updatedComments);
        showToast("Comment deleted successfully!", "success");
      } catch (error: any) {
        showToast(`Error deleting comment: ${error.message}`, "error");
      }
    }
  };

  const handleEditComment = (comment: any) => {
    setEditingCommentId(comment.id);
    setEditForm({
      name: comment.name || "",
      email: comment.email || "",
      body: comment.body || "",
    });
  };

  const handleSaveEdit = () => {
    if (!editingCommentId) return;

    const updatedComments = currentComments.map((comment) =>
      comment.id === editingCommentId ? { ...comment, ...editForm } : comment
    );

    setCurrentComments?.(updatedComments);
    setEditingCommentId(null);
    setEditForm({ name: "", email: "", body: "" });
    showToast("Comment updated successfully!", "success");
  };

  const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditForm({ name: "", email: "", body: "" });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
            <FiMessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            Comments ({currentComments.length})
          </h3>
        </div>
        <button
          onClick={() => setIsAddingComment(!isAddingComment)}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 hover:scale-105 ${
            isAddingComment
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-[#3F72AF] text-white hover:bg-[#112D4E] hover:shadow-lg"
          }`}
        >
          {isAddingComment ? (
            <>
              <FiX className="w-4 h-4" />
              <span>Cancel</span>
            </>
          ) : (
            <>
              <FiPlus className="w-4 h-4" />
              <span>Add Comment</span>
            </>
          )}
        </button>
      </div>

      {/* Add Comment Form */}
      {isAddingComment && (
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <form
            onSubmit={handleSubmit(handleCommentSubmit)}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <div className="relative">
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 pl-10 rounded-lg border-2 outline-none transition-all duration-200 ${
                      errors.name
                        ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                        : "border-gray-200 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 bg-white text-gray-900 placeholder-gray-500"
                    }`}
                  />
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  {watchedName && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          watchedName.length >= 2
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                      ></div>
                    </div>
                  )}
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name.message}</p>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <div className="relative">
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="Enter your email"
                    className={`w-full px-4 py-3 pl-10 rounded-lg border-2 outline-none transition-all duration-200 ${
                      errors.email
                        ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                        : "border-gray-200 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 bg-white text-gray-900 placeholder-gray-500"
                    }`}
                  />
                  <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  {watchedEmail && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(watchedEmail)
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                      ></div>
                    </div>
                  )}
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Body Input */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Comment
              </label>
              <div className="relative">
                <textarea
                  {...register("body")}
                  rows={3}
                  placeholder="Write your comment here..."
                  className={`w-full px-4 py-3 rounded-lg border-2 outline-none transition-all duration-200 resize-none ${
                    errors.body
                      ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                      : "border-gray-200 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 bg-white text-gray-900 placeholder-gray-500"
                  }`}
                />
                {watchedBody && (
                  <div className="absolute bottom-3 right-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        watchedBody.length >= 5
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {watchedBody.length}/5
                    </span>
                  </div>
                )}
              </div>
              {errors.body && (
                <p className="text-red-500 text-sm">{errors.body.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#3F72AF] to-[#112D4E] text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <FiPlus className="w-4 h-4" />
              <span>Add Comment</span>
            </button>
          </form>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {currentComments.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">💬</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No comments yet
            </h3>
            <p className="text-gray-500">
              Be the first to share your thoughts!
            </p>
          </div>
        ) : (
          currentComments.map((comment) => (
            <div
              key={comment.id}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
            >
              {editingCommentId === comment.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                      placeholder="Name"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) =>
                        setEditForm({ ...editForm, email: e.target.value })
                      }
                      placeholder="Email"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none"
                    />
                  </div>
                  <textarea
                    value={editForm.body}
                    onChange={(e) =>
                      setEditForm({ ...editForm, body: e.target.value })
                    }
                    rows={3}
                    placeholder="Comment"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none resize-none"
                  />
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleSaveEdit}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                        <FiUser className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {comment.name}
                        </h4>
                        <p className="text-sm text-gray-600">{comment.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        <FiClock className="w-3 h-3 mr-1" />
                        {formatDate(comment.date)}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-4">
                    {comment.body}
                  </p>

                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => handleEditComment(comment)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleCommentDelete(comment.id)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsModel;
