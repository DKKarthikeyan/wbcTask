import axios, { type AxiosInstance } from "axios";

import type { user } from "../Type/Register/user";
import type {
  patchResetPasswordPayLoad,
  patchUserPayLoad,
} from "../Type/Login/PatchUser";
import type { userQueryParamsType } from "../Type/type";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

const baseURL = "http://localhost:3000";
const uatBaseURL =
  "https://uat.mountelectronics.in.mountelectronics.in:442/api";

// const apiBase = axios.create({
//   timeout: 5000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// const imageApiBase = axios.create({
//   timeout: 5000,
//   headers: {
//     "Content-Type": "multipart/form-data",
//   },
// });

const createAxiosInstance = (contentType: string) => {
  return axios.create({
    timeout: 5000,
    headers: {
      "Content-Type": contentType,
    },
  });
};

const attachAuthInterceptor = (axiosInstance: AxiosInstance) => {
  axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("custom_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};

export const apiBase = createAxiosInstance("application/json");
const imageApiBase = createAxiosInstance("multipart/form-data");

attachAuthInterceptor(apiBase);
attachAuthInterceptor(imageApiBase);

export const Paths = {
  getCustomerDetails: (userQueryParams: userQueryParamsType) => {
    let finalString = ``;

    Object.entries(userQueryParams.filters).forEach(([key, val]) => {
      if (val.value) {
        finalString += `&${key.charAt(0).toUpperCase() + key.slice(1)}=${
          val.value
        }`;
      }
    });

    const params = `?SkipCount=${userQueryParams.SkipCount}&MaxResultCount=${userQueryParams.MaxResultCount}&Sorting=${userQueryParams.Sorting.key}+${userQueryParams.Sorting.order}${finalString}${userQueryParams.status.code}`;
    const URL =
      uatBaseURL + "/identity/customer-application-services/paged" + params;
    return apis("GET", URL);
  },

  getPersonItemDetails: (person: any) => {
    const URL =
      uatBaseURL +
      `/identity/${person.person}-application-services/${person.id}`;
    return apis("GET", URL);
  },

  getContactDetails: (user: any) => {
    const URL = uatBaseURL + `/identity/contact-detail/by-user/${user}`;
    return apis("GET", URL);
  },

  postPersonDetails: (personDetails: any) => {
    const URL =
      uatBaseURL + `/identity/${personDetails.person}-application-services`;
    return apis("POST", URL, personDetails.personDetails);
  },

  postContactDetails: (contactDetails: any) => {
    const URL = uatBaseURL + `/identity/contact-detail/or-update`;
    return apis("POST", URL, contactDetails);
  },

  getUsersDetails: () => {
    const URL = baseURL + "/users";
    return apis("GET", URL);
  },

  getLoggedInUserDetails: (loginId: string) => {
    const URL = baseURL + `/users?id=${loginId}`;
    return apis("GET", URL);
  },

  getTaxList: (person: string) => {
    const URL =
      uatBaseURL +
      `/identity/${person}-application-services/create-or-update-${person}/0`;
    return apis("GET", URL);
  },

  getFileFetch: (person: any) => {
    const URL =
      uatBaseURL +
      `/identity/${person.person}-application-services/${person.id}/profile-link`;
    return apis("GET", URL, person.id);
  },

  putCustomerItemDetails: (editedCustomerDetailsPayload: any) => {
    const URL =
      uatBaseURL +
      `/identity/customer-application-services/${editedCustomerDetailsPayload.customerId}`;
    return apis("PUT", URL, editedCustomerDetailsPayload.editedCustomerDetails);
  },

  putFileUpload: (file: any) => {
    const params = `?fileType=${file.fileType}`;
    const URL =
      uatBaseURL +
      `/identity/${file.person}-application-services/${file.personId}/profile` +
      params;
    return apis("PUT", URL, file.formData, "file");
  },

  postUserDetails: (userDetails: user) => {
    const URL = baseURL + "/users";
    return apis("POST", URL, userDetails);
  },

  patchUserToken: (userToken: patchUserPayLoad) => {
    const URL = baseURL + `/users/${userToken.id}`;
    return apis("PATCH", URL, { token: userToken.token });
  },

  patchUserPassword: (userPassword: patchResetPasswordPayLoad) => {
    const URL = baseURL + `/users/${userPassword.id}`;
    return apis("PATCH", URL, { password: userPassword.password });
  },

  deleteCustomerItem: (customerId: number | string) => {
    const URL =
      uatBaseURL +
      `/identity/customer-application-services/${customerId}?undo=false`;
    return apis("DELETE", URL);
  },

  deleteFile: (person: any) => {
    const URL =
      uatBaseURL +
      `/identity/${person.person}-application-services/${person.id}/profile`;
    return apis("DELETE", URL);
  },

  getDealerDetails: (userQueryParams: userQueryParamsType) => {
    let finalString = ``;

    Object.entries(userQueryParams.filters).forEach(([key, val]) => {
      if (val.value) {
        finalString += `&${key.charAt(0).toUpperCase() + key.slice(1)}=${
          val.value
        }`;
      }
    });

    const params = `?SkipCount=${userQueryParams.SkipCount}&MaxResultCount=${userQueryParams.MaxResultCount}&Sorting=${userQueryParams.Sorting.key}+${userQueryParams.Sorting.order}${finalString}${userQueryParams.status.code}`;
    const URL =
      uatBaseURL + "/identity/dealer-application-services/paged" + params;
    return apis("GET", URL);
  },

  putDealerItem: (dealerItem: any) => {
    const URL =
      uatBaseURL +
      `/identity/dealer-application-services/${dealerItem.dealerId}`;
    return apis("PUT", URL, dealerItem.dealerItem);
  },

  deleteDealerItem: (dealerId: number | string) => {
    const URL =
      uatBaseURL +
      `/identity/dealer-application-services/${dealerId}?undo=false`;
    return apis("DELETE", URL);
  },

  deleteContactItem: (contactId: number | string) => {
    const URL = uatBaseURL + `/identity/contact-detail/${contactId}`;
    return apis("DELETE", URL);
  },
};

export const apiServices = {
  getuserTableDetails: (selectedStatus: { name: string; code: string }) => {
    const URL = `/members?${selectedStatus.code}`;
    return apis("GET", URL, undefined, undefined, false);
  },

  getAlluserDetails: () => {
    const URL = "/members";
    return apis("GET", URL, undefined, undefined, false);
  },

  getuserDetails: (userId: string) => {
    const URL = `/members/${userId}`;
    return apis("GET", URL, undefined, undefined, false);
  },

  postUserDetails: (userDetails: any) => {
    const URL = "/members";
    return apis("POST", URL, userDetails, undefined, false);
  },
  updateUserDetails: (userId: string, userDetails: any) => {
    const URL = `/members/${userId}`;
    return apis("PUT", URL, userDetails, undefined, false);
  },

  deleteUserDetails: (userId: string) => {
    const URL = `/members/${userId}`;
    return apis("PATCH", URL, { isDeleted: true }, undefined, false);
  },
  restoreUserDetails: (userId: string) => {
    const URL = `/members/${userId}`;
    return apis("PATCH", URL, { isDeleted: false }, undefined, false);
  },
};

const apis = async (
  method: string,
  URL: string,
  payload?: any,
  type?: string,
  isUAT: boolean = true
) => {
  let apiCall;

  if (method == "GET") {
    apiCall = (isUAT ? apiBase : axiosInstance).get(URL);
  }

  if (method == "PUT") {
    if (type == "file") {
      apiCall = imageApiBase.put(URL, payload);
    } else {
      apiCall = (isUAT ? apiBase : axiosInstance).put(URL, payload);
    }
  }

  if (method == "POST") {
    apiCall = (isUAT ? apiBase : axiosInstance).post(URL, payload);
  }

  if (method == "PATCH") {
    apiCall = (isUAT ? apiBase : axiosInstance).patch(URL, payload);
  }

  if (method == "DELETE") {
    apiCall = (isUAT ? apiBase : axiosInstance).delete(URL);
  }

  try {
    const response = await apiCall;

    return isUAT ? response : response?.data;
  } catch (error: any) {
    throw error;
  }
};

const AXIOSSWITCH = (method: string, url: string, data?: any) => {
  switch (method) {
    case "GET":
      return axiosInstance.get(url);
    case "POST":
      return axiosInstance.post(url, data);
    case "PUT":
      return axiosInstance.put(url, data);
    case "PATCH":
      return axiosInstance.patch(url, data);
    case "DELETE":
      return axiosInstance.delete(url);
    default:
      throw new Error("Invalid method");
  }
};

export default AXIOSSWITCH;
