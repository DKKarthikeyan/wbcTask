import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiServices } from "../../Api/api";
import type { UserFormType } from "../../Type/Users/userType";
import { showToast } from "../../helper/HelperFunction/helperFunction";

export const useGetUserTableDetails = (selectedStatus: {
  name: string;
  code: string;
}) => {
  return useQuery({
    queryKey: ["userTable", selectedStatus.code],
    queryFn: async () => {
      const response = await apiServices.getuserTableDetails(selectedStatus);
      const transformed = response?.map((u: UserFormType) => ({
        id: u.id,
        name: u.personalInfo?.name,
        email: u.contactInfo?.email,
        phoneNumber: u.contactInfo?.phoneNumber,
        country: u.personalInfo?.country,
        isPassport: u.contactInfo?.isPassport,
        isLicense: u.contactInfo?.isLicense,
        isDeleted: u.isDeleted,
      }));

      return transformed;
    },
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    enabled: !!selectedStatus,
  });
};

export const useDeleteUserDetails = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["deleteUserDetails"],
    mutationFn: (userId: any) => {
      // return Promise.resolve();
      return apiServices.deleteUserDetails(userId);
    },
    onSuccess: () => {
      showToast("User Deleted Successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["userTable"] });
    },
  });
};

export const useRestoreUserDetails = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["restoreUserDetails"],
    mutationFn: (userId: any) => {
      return apiServices.restoreUserDetails(userId);
    },
    onSuccess: () => {
      showToast("User Restored Successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["userTable"] });
    },
  });
};
