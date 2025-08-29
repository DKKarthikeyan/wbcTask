import type { commentsType } from "./type";
import { commentSchema } from "../Schema/CommentModelSchema";
import z from "zod";

export type commentData = z.infer<typeof commentSchema>;

export type BulkCommentsModelProps = {
  localMode?: boolean;
  localComments?: commentData[];
  setLocalComments?: React.Dispatch<React.SetStateAction<commentData[]>>;
  validateAllComments?: React.MutableRefObject<() => boolean>;
};

export type Props = {
  isFromPost?: boolean;
  comments: commentsType[];
  postId?: string;
  refreshComments?: () => Promise<void>;
} & BulkCommentsModelProps;