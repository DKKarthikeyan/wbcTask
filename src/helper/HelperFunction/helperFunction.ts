import { toast } from "react-toastify";
import type { postsType } from "../../Type/type";

export const truncateText = (text: string, maxLength: number) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

export const getPaginatedPosts = (
  page: number,
  limit: number,
  filteredPosts: any[]
) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return filteredPosts.slice(startIndex, endIndex);
};

export const showToast = (
  message: string,
  type: "success" | "error" | "info" = "success"
) => {
  if (type === "success") {
    toast.success(message);
  } else if (type === "info") {
    toast.info(message);
  } else {
    toast.error(message);
  }
};

export const getPostValidatedDate = (data: postsType[] = []) => {
  return data.map((d) => ({
    ...d,
    // Keep original date for filtering, add formatted date for display
    originalDate: d.date,
    // Create a proper date object for sorting
    sortDate: new Date(d.date ?? ""),
    date: new Date(d.date ?? "").toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  }));
};


export function useCombinedStatus(...queriesOrMutations: any[]) {
  return {
    isLoading: queriesOrMutations.some(q => q.isLoading || q.isPending),
    isError: queriesOrMutations.some(q => q.isError),
    error: queriesOrMutations.find(q => q.error)?.error || null,
  };
}
