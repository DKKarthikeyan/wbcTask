import { mapDealerPayloadToFormValues, mapEditDealerPayloadToFormValues } from "../../helper/HelperFunction/Dealer/Dealer";
import type {
  DealerResponse,
  payloadDealerDetails,
} from "../../Type/Dealers/dealerType";
import { DEALER_TYPE } from "./actionType";

const initialDealerState: {
  isLoading: boolean;
  dealerResponse: DealerResponse;
  contactDetails:any;
  fetchedDealerEditDetails: any;
  mappedDealerEditDetails:any
  errorMsg:string[] ;
  taxList: [];
  vehicleBrandList: [];
  showDeleteConfirm: boolean;
  idToDelete: number | null;
  selectedDealers: any[];
  isBulkDelete: boolean;
  toastMessage: {msg:string,type?:string};
  selectedStatus: { name: string; code: string };
  dealerItem: payloadDealerDetails;
} = {
  isLoading: false,
  selectedDealers: [],
  dealerResponse: {
    totalCount: 0,
    items: [],
  },
  fetchedDealerEditDetails:{},
  mappedDealerEditDetails:{},
  errorMsg: [],
  showDeleteConfirm: false,
  idToDelete: null,
  isBulkDelete: false,
  selectedStatus: { name: "Active", code: "&IsDeleted=false" },
  toastMessage: {msg:"",type:"",},
  dealerItem: {
    creditAmount: 0,
    creditDays: 0,
    dealerCode: "",
    feedbackRequired: false,
    otherDetails: "",
    paymentType: "",
    permitFormRequired: false,
    taxTypeId: 0,
    user: {
      userName: "",
      name: "",
      email: "",
      emailConfirmed: false,
      address: "",
      alternateNumber: "",
      city: "",
      dateOfBirth: "",
      gstNumber: "",
      isActive: false,
      isVerfied: false,
      lockoutEnabled: false,
      phoneNumber: "",
      pincode: "",
      region: "",
      sendEmail: false,
      sendSms: false,
      sendWhatsapp: false,
      weddingDate: "",
    },
    vehicleBrandMapList: [],
  },
  taxList: [],
  vehicleBrandList: [],
  contactDetails:[],
};

export const dealerReducer = (state = initialDealerState, action: any) => {
  switch (action.type) {
    case DEALER_TYPE.INITIATE_DEALER_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DEALER_FETCH:
      return {
        ...state,
        isLoading: false,
        dealerResponse: action.payload,
      };

    case DEALER_TYPE.ERROR_DEALER_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case DEALER_TYPE.INITIATE_DEALER_ITEM_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DEALER_ITEM_FETCH:
      return {
        ...state,
        isLoading: false,
        fetchedDealerEditDetails: mapDealerPayloadToFormValues(action.payload),
      };

    case DEALER_TYPE.ERROR_DEALER_ITEM_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };


      
        case DEALER_TYPE.INITIATE_CONTACT_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_CONTACT_FETCH:
      return {
        ...state,
        isLoading: false,
        mappedDealerEditDetails:mapEditDealerPayloadToFormValues({ fetchedEditDetails: state.fetchedDealerEditDetails,
  contactDetailsPayload: action.payload}),
      };

    case DEALER_TYPE.ERROR_CONTACT_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };


      


        case DEALER_TYPE.INITIATE_PUT_DEALER_ITEM:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_PUT_DEALER_ITEM:
      return {
        ...state,
        isLoading: false,
      };

    case DEALER_TYPE.ERROR_PUT_DEALER_ITEM:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case DEALER_TYPE.INITIATE_DELETE_DEALER_ITEM:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DELETE_DEALER_ITEM:
      return {
        ...state,
        isLoading: false,
      };

    case DEALER_TYPE.ERROR_DELETE_DEALER_ITEM:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

      case DEALER_TYPE.INITIATE_DELETE_CONTACT_ITEM:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DELETE_CONTACT_ITEM:
      return {
        ...state,
        isLoading: false,
      };

    case DEALER_TYPE.ERROR_DELETE_CONTACT_ITEM:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };


    case DEALER_TYPE.INITIATE_DEALER_POST:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DEALER_POST:
      return {
        ...state,
        isLoading: false,
        dealerItem: action.payload,
      };

    case DEALER_TYPE.ERROR_DEALER_POST:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };



        case DEALER_TYPE.INITIATE_CONTACT_POST:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_CONTACT_POST:
      return {
        ...state,
        isLoading: false,
      };

    case DEALER_TYPE.ERROR_CONTACT_POST:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };


    case DEALER_TYPE.INITIATE_DROPDOWN_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case DEALER_TYPE.SUCCESS_DROPDOWN_FETCH:
      let formattedVehicleBrandList = action.payload?.vehicleBrandList ?? "";
      let formattedTaxList = action.payload?.taxList ?? "";

      return {
        ...state,
        isLoading: false,
        taxList: formattedTaxList,
        vehicleBrandList: formattedVehicleBrandList,
      };

    case DEALER_TYPE.ERROR_DROPDOWN_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

       case DEALER_TYPE.SET_CONTACT_DETAILS:
      return {
        ...state,
        contactDetails:action.payload,
      };

    case DEALER_TYPE.SET_SELECTED_DEALERS:
      return {
        ...state,
        selectedDealers: action.payload,
      };

       case DEALER_TYPE.SET_SELECTED_STATUS:
      return {
        ...state,
        selectedStatus: action.payload,
      };

    case DEALER_TYPE.SET_SHOW_DELETE_CONFIRM:
      return {
        ...state,
        showDeleteConfirm: action.payload,
      };

    case DEALER_TYPE.SET_ID_TO_DELETE:
      return {
        ...state,
        idToDelete: action.payload,
      };

    case DEALER_TYPE.SET_IS_BULK_DELETE:
      return {
        ...state,
        isBulkDelete: action.payload,
      };

    case DEALER_TYPE.CLEAR_DEALER_ERROR:
      return {
        ...state,
        isLoading:false,
        errorMsg: [],
      };

    case DEALER_TYPE.SET_TOAST_MESSAGE:
      return {
        ...state,
        toastMessage: action.payload,
      };

    default:
      return state;
  }
};
