import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { postsType, commentsType } from "../../../Type/type";
import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import "react-toastify/dist/ReactToastify.css";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import { FaEdit } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import AXIOSSWITCH from "../../../Api/api";
import Comments from "../../../shared/CommentsModel";
import LoaderModel from "../../../shared/LoaderModel";

const Post: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<postsType | null>(null);
  const [comments, setComments] = useState<commentsType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);

  const fetchPostAndComments = async () => {
    try {
      setIsLoading(true);
      const [postResponse, commentsResponse] = await Promise.all([
        AXIOSSWITCH("GET", "/posts"),
        AXIOSSWITCH("GET", "/comments"),
      ]);
      const id = Number(postId);
      const filteredPost = postResponse.data.find(
        (post: postsType) => post.id == id
      );
      if (!filteredPost) {
        setError("Post not found");
        return;
      }

      const filteredComments = commentsResponse.data.filter(
        (comment: commentsType) => comment.postId == parseInt(postId!)
      );

      setPost(filteredPost);
      setComments(filteredComments);
    } catch (err) {
      setError("Failed to fetch post data");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPostAndComments();
  }, []);

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleDelete = async () => {
    try {
      await AXIOSSWITCH("DELETE", `/comments?postId=${postId}`);

      await AXIOSSWITCH("DELETE", `/posts/${postId}`);
      navigate("/home");
      showToast("Post deleted successfully!", "success");
    } catch (err) {
      setError("Failed to delete post");
      showToast("Failed to delete post", "error");
      console.error(err);
    } finally {
      setShowDeleteConfirm(false);
    }
  };

  if (isLoading) return <LoaderModel />;
  if (error) return <div className="error-message">{error}</div>;
  if (!post) return <div className="not-found">Post not found</div>;

  return (
    <div className="container">
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        IdToDelete={Number(postId) || null}
        handleDelete={handleDelete}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="post"
      />

      <div className="post-detail-card">
        <h2 className="post-detail-title">{post.title}</h2>
        <p className="post-detail-body">{post.body}</p>
        <div className="post-actions-post">
          <RenderButtonChildren
            functionName={() => navigate(-1)}
            className="action-button back-button"
          >
            <IoMdArrowRoundBack />
          </RenderButtonChildren>
          <RenderButtonChildren
            functionName={() => navigate(`/post/${postId}`)}
            className="action-button edit-button"
          >
            <FaEdit />
          </RenderButtonChildren>
        </div>
      </div>

      <Comments
        isFromPost={true}
        comments={comments}
        postId={postId!}
        refreshComments={fetchPostAndComments}
      />
    </div>
  );
};

export default Post;
