import { useMutation, useQuery } from "@tanstack/react-query";
import { apiServices } from "../../Api/api";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import { useNavigate } from "react-router-dom";
import { ROUTER } from "../../Routes/NavigationRoute";

export const useGetAllUserDetails = () => {
  return useQuery({
    queryKey: ["getAllUsers"],
    queryFn: () => apiServices.getAlluserDetails(),
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserDetails = (userId: string) => {
  return useQuery({
    queryKey: ["getEditUser", userId],
    queryFn: async () => {
      const response = await apiServices.getuserDetails(userId);

      if (response?.personalInfo?.dateOfBirth) {
        response.personalInfo.dateOfBirth = new Date(
          response.personalInfo.dateOfBirth
        );
      }
      return response;
    },
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    enabled: !!userId,
  });
};

export const usePostUserDetails = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: ["postUserDetails"],
    mutationFn: (userDetails: any) => {
      return apiServices.postUserDetails(userDetails);
    },
    onSuccess: () => {
      navigate(ROUTER.USERS);
      showToast("User Created Successfully", "success");
    },
  });
};

export const useUpdateUserDetails = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: ["updateUserDetails"],
    mutationFn: ({
      userId,
      userDetails,
    }: {
      userId: string;
      userDetails: any;
    }) => {
      return apiServices.updateUserDetails(userId, userDetails);
    },
    onSuccess: () => {
      navigate(ROUTER.USERS);
      showToast("User Edited Successfully", "success");
    },
  });
};
