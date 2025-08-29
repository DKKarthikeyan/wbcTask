import type { AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { booleanBodyTemplate } from "../../TableTemplates/commonTemplate";
import { userNameBodyTemplate } from "../../TableTemplates/usersTemplate";
import type { Dispatch } from "redux";
import { setFilteredStates } from "../../../store/action";
import type { FileRejection } from "react-dropzone";
import { showToast } from "../helperFunction";
import type { UserFormType } from "../../../Type/Users/userType";
import type { userFormData } from "../../../Screens/Protected/Users/CreateEditUser";
import { validationMessages as msg } from "../../../config/validationMessages";
import type {
  Path,
  UseFormClearErrors,
  UseFormSetError,
} from "react-hook-form";

export const userConstants = {
  PERSONAL_INFO: "personalInfo",
  CONTACT_INFO: "contactInfo",
  STUDENT_INFO: "studentInfo",
  EMPLOYMENT_INFO: "employmentInfo",
  DOCUMENT_UPLOAD: "documentUpload",
  TERMS_AND_CONDITIONS: "t&c",
  STUDENT_INFO_RADIO: "Student",
  EMPLOYMENT_INFO_RADIO: "Employed",
} as const;

export const userDetailsConfig = {
  personalInfo: [
    { label: "Full Name", key: "name" },
    { label: "Father's Name", key: "fatherName" },
    { label: "Mother's Name", key: "motherName" },
    { label: "Date of Birth", key: "dateOfBirth", type: "date" },
    { label: "Gender", key: "gender" },
    { label: "Marital Status", key: "maritalStatus" },
    { label: "Blood Group", key: "bloodGroup" },
    { label: "Religion", key: "religion" },
    { label: "Country", key: "country" },
    { label: "Employment Status", key: "employmentStatus" },
    { label: "Languages Known", key: "languagesKnown", type: "array" },
    { label: "Hobbies", key: "hobbies", type: "array" },
    { label: "Has Handicap", key: "isHandicap", type: "boolean" },
    { label: "GST Number", key: "gstNumber" },
    { label: "PAN/EIN Number", key: "panEinNumber" },
  ],
  contactInfo: [
    { label: "Primary Email", key: "email" },
    { label: "Alternate Email", key: "alternateEmail" },
    { label: "Phone Number", key: "phoneNumber" },
    { label: "Alternate Number", key: "alternateNumber" },
    { label: "Address", key: "address" },
    { label: "Alternate Address", key: "alternateAddress" },
    { label: "City", key: "city" },
    { label: "State", key: "state" },
    { label: "ZipCode", key: "zipCode" },
    { label: "Preferred Contact", key: "prefferedContact" },
    { label: "Has Passport", key: "isPassport", type: "boolean" },
    { label: "Has License", key: "isLicense", type: "boolean" },
  ],
  studentInfo: [
    { label: "College Name", key: "collegeName" },
    { label: "Student ID", key: "studentId" },
    { label: "Student Email", key: "studentEmail" },
    { label: "Course", key: "course" },
    { label: "Year of Study", key: "yearOfStudy" },
    { label: "Enrollment Number", key: "enrollmentNumber" },
    { label: "Skills", key: "skills", type: "array" },
    {
      label: "Extracurricular Activities",
      key: "extracurricularActivities",
      type: "array",
    },
    { label: "First Graduate", key: "isFirstGraduate", type: "boolean" },
  ],
  employmentInfo: [
    { label: "Company Name", key: "companyName" },
    { label: "Employee ID", key: "employeeId" },
    { label: "Office Email", key: "officeEmail" },
    { label: "Job Title", key: "jobTitle" },
    { label: "Employment Type", key: "employmentType" },
    { label: "Department", key: "department" },
    { label: "Years of Experience", key: "yearsOfExperience" },
    { label: "Work Location", key: "workLocation" },
    { label: "Technical Skills", key: "technicalSkills", type: "array" },
  ],
};

export const usercolumns = [
  {
    field: "name",
    header: "Name",
    isFrozen: true,
    sortable: true,
    filter: true,
    body: userNameBodyTemplate,
    filterField: "name",
    filterPlaceholder: "Search by name",
    headerClassName:
      "bg-[#F9F7F7] text-[#112D4E] min-w-[250px] font-semibold border-b border-gray-200",
  },
  {
    field: "email",
    header: "Email",
    sortable: true,
    filter: true,
    filterField: "email",
    filterPlaceholder: "Search by email",
  },
  {
    field: "phoneNumber",
    header: "Mobile",
    sortable: true,
    filter: true,
    filterField: "phoneNumber",
    filterPlaceholder: "Search by mobile",
    headerClassName: "GridHeader min-w-[150px] ",
  },
  {
    field: "country",
    header: "Country",
    headerClassName: "GridHeader",
  },
  {
    field: "isPassport",
    header: "Passport",
    body: (rowData: any) => booleanBodyTemplate(rowData.isPassport),
    style: { minWidth: "100px" },
    headerClassName: "GridHeader",
  },
  {
    field: "isLicense",
    header: "License",
    body: (rowData: any) => booleanBodyTemplate(rowData.isLicense),
    style: { minWidth: "100px" },
    headerClassName: "GridHeader",
  },
];

export const userTabMask = {
  PAN_MASK: "aaaaa9999a",
  EIN_MASK: "99-9999999",
  IN_NUMBER_MASK: "99999 99999",
  US_NUMBER_MASK: "(999) 999-9999",
};

export const countryItemTemplate = (item: { name: string; code: string }) => {
  return (
    <div className="flex items-center">
      <img
        alt={item.name}
        src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
        className={`flag flag-${item.code} mr-2`}
        style={{ width: "18px" }}
      />
      <div>{item.name}</div>
    </div>
  );
};

export const countries = [
  { label: "India", value: "India" },
  { label: "United States", value: "United States" },
];

export const userGender = [
  { value: "Male", key: "M" },
  { value: "Female", key: "F" },
  { value: "Other", key: "O" },
] as const;

export const employmentStatuses = [
  { value: "Student", key: "S" },
  { value: "Employed", key: "E" },
] as const;

export const userStatus = [
  { name: "All", code: "" },
  { name: "Active", code: "isDeleted=false" },
  { name: "Deleted", code: "isDeleted=true" },
];

export const bloodGroups = [
  { label: "A+", value: "A+" },
  { label: "A-", value: "A-" },
  { label: "B+", value: "B+" },
  { label: "B-", value: "B-" },
  { label: "O+", value: "O+" },
  { label: "O-", value: "O-" },
  { label: "AB+", value: "AB+" },
  { label: "AB-", value: "AB-" },
];

export const religions = [
  { label: "Hindu", value: "hindu" },
  { label: "Muslim", value: "muslim" },
  { label: "Christian", value: "christian" },
  { label: "Sikh", value: "sikh" },
  { label: "Buddhist", value: "buddhist" },
  { label: "Jain", value: "jain" },
  { label: "Other", value: "other" },
];

export const maritalStatus = [
  { label: "Single", value: "Single" },
  { label: "Married", value: "Married" },
  { label: "Divorced", value: "Divorced" },
  { label: "Widowed", value: "Widowed" },
];

export const languagesKnown = [
  { label: "Tamil", value: "Tamil" },
  { label: "English", value: "English" },
  { label: "Telugu", value: "Telugu" },
  { label: "Kanada", value: "Kanada" },
  { label: "Malayalam", value: "Malayalam" },
  { label: "Hindi", value: "Hindi" },
  { label: "Japanese", value: "Japanese" },
];

export const hobbies = [
  { label: "Reading", value: "Reading" },
  { label: "Traveling", value: "Traveling" },
  { label: "Photography", value: "Photography" },
  { label: "Cooking", value: "Cooking" },
  { label: "Gardening", value: "Gardening" },
  { label: "Gaming", value: "Gaming" },
  { label: "Music", value: "Music" },
  { label: "Dancing", value: "Dancing" },
  { label: "Sports", value: "Sports" },
  { label: "Drawing", value: "Drawing" },
];

export const indianStates: string[] = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export const unitedStatesStates: string[] = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

export const prefferedContact = [
  { value: "Phone", key: "P" },
  { value: "Email", key: "E" },
  { value: "WhatsApp", key: "W" },
] as const;

export const courses = [
  { label: "Computer Science", value: "computer_science" },
  { label: "Information Technology", value: "information_technology" },
  { label: "Electronics", value: "electronics" },
  { label: "Mechanical Engineering", value: "mechanical_engineering" },
  { label: "Civil Engineering", value: "civil_engineering" },
  { label: "Business Administration", value: "business_administration" },
  { label: "Economics", value: "economics" },
  { label: "Psychology", value: "psychology" },
  { label: "Mathematics", value: "mathematics" },
  { label: "Other", value: "other" },
];

export const yearOfStudy = [
  { label: "1st Year", value: "1" },
  { label: "2nd Year", value: "2" },
  { label: "3rd Year", value: "3" },
  { label: "4th Year", value: "4" },
];

export const extracurricularActivities = [
  { label: "Sports", value: "sports" },
  { label: "Music", value: "music" },
  { label: "Dance", value: "dance" },
  { label: "Drama", value: "drama" },
  { label: "Debate", value: "debate" },
  { label: "Volunteering", value: "volunteering" },
  { label: "NCC/NSS", value: "ncc_nss" },
  { label: "Other", value: "other" },
];

export const studentSkills = [
  { label: "Java", value: "java" },
  { label: "Python", value: "python" },
  { label: "C++", value: "c++" },
  { label: "JavaScript", value: "javascript" },
  { label: "React", value: "react" },
  { label: "Node.js", value: "nodejs" },
  { label: "SQL", value: "sql" },
  { label: "UI/UX Design", value: "ui_ux" },
  { label: "Communication", value: "communication" },
  { label: "Problem Solving", value: "problem_solving" },
  { label: "Teamwork", value: "teamwork" },
  { label: "Time Management", value: "time_management" },
];

export const employmentTypes = [
  { label: "Full-Time", value: "Full-Time" },
  { label: "Part-Time", value: "Part-Time" },
  { label: "Internship", value: "Internship" },
  { label: "Contract", value: "Contract" },
  { label: "Freelance", value: "Freelance" },
  { label: "Remote", value: "Remote" },
];

export const departments = [
  { label: "Engineering", value: "Engineering" },
  { label: "Product", value: "Product" },
  { label: "Design", value: "Design" },
  { label: "Human Resources", value: "Human Resources" },
  { label: "Marketing", value: "Marketing" },
  { label: "Sales", value: "Sales" },
  { label: "Finance", value: "Finance" },
  { label: "Operations", value: "Operations" },
  { label: "Customer Support", value: "Customer Support" },
  { label: "Research & Development", value: "Research & Development" },
];

export const universalSkills = [
  { label: "Communication", value: "Communication" },
  { label: "Teamwork", value: "Teamwork" },
  { label: "Problem Solving", value: "Problem Solving" },
  { label: "Time Management", value: "Time Management" },
  { label: "Leadership", value: "Leadership" },
  { label: "Adaptability", value: "Adaptability" },
  { label: "Creativity", value: "Creativity" },
  { label: "Critical Thinking", value: "Critical Thinking" },
  { label: "Collaboration", value: "Collaboration" },
  { label: "Decision Making", value: "Decision Making" },
];

export const yearsOfExperience = [
  { label: "Fresher", value: "0" },
  { label: "1 Year", value: "1" },
  { label: "2 Years", value: "2" },
  { label: "3 Years", value: "3" },
  { label: "4 Years", value: "4" },
  { label: "5 Years", value: "5" },
  { label: "5-10 Years", value: "5-10" },
  { label: "10+ Years", value: "10+" },
];

export const stateItemTemplate = (item: string | null) => {
  if (!item) {
    return (
      <div className="flex items-center px-2 py-2 text-gray-500 italic">
        <i className="pi pi-exclamation-triangle text-red-500 mr-2"></i>
        <span>No records found</span>
      </div>
    );
  }

  return (
    <div className="flex items-center px-2 py-1">
      <i className="pi pi-map-marker text-green-600 mr-2"></i>
      <span>{item}</span>
    </div>
  );
};

export const searchStates = (
  event: AutoCompleteCompleteEvent,
  country: string,
  dispatch: Dispatch
) => {
  const query = event.query.toLowerCase();
  const states = country === "India" ? indianStates : unitedStatesStates;

  let filtered = states.filter((state) =>
    state.toLowerCase().startsWith(query)
  );

  if (filtered.length === 0) {
    filtered = [""]; // 👈 placeholder for "No records found"
  }

  dispatch(setFilteredStates(filtered));
};

export const phoneCountries = [
  { label: "India", value: "India", code: "+91", flagCode: "in" },
  {
    label: "United States",
    value: "United States",
    code: "+1",
    flagCode: "us",
  },
] as const;

export const flagItemTemplate = (option: (typeof phoneCountries)[number]) => (
  <div className="flex items-center gap-2">
    <img
      alt={option.label}
      src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
      className={`flag flag-${option.flagCode}`}
      style={{ width: "18px" }}
    />
    <span>
      {option.label} {option.code}
    </span>
  </div>
);

export const flagValueTemplate = (option?: (typeof phoneCountries)[number]) => {
  if (!option)
    return (
      <div className="flex-center gap-2">
        <img
          alt="India"
          src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
          className={`flag flag-in`}
          style={{ width: "18px" }}
        />
        <span className="text-sm">+91</span>
      </div>
    );
  return (
    <div className="flex-center gap-2">
      <img
        alt={option.label}
        src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
        className={`flag flag-${option.flagCode}`}
        style={{ width: "18px" }}
      />
      <span className="text-sm">{option.code}</span>
    </div>
  );
};

// ---------------- Document Upload -----------------
export const documentUploadOptions = [
  { label: "Aadhar Card", value: "aadharCard" },
  { label: "PAN Card", value: "panCard" },
  { label: "Passport", value: "passport" },
  { label: "Driving License", value: "drivingLicense" },
  { label: "Voter ID", value: "voterId" },
  { label: "College/Employee ID Card", value: "idCard" },
  { label: "Marksheet / Degree Certificate", value: "marksheetOrDegree" },
];

export const handleUserFileRejection = (
  fileRejections: readonly FileRejection[]
) => {
  if (fileRejections.length > 0) {
    fileRejections.forEach(({ file, errors }) => {
      errors.forEach((err) => {
        if (err.code === "file-too-large") {
          if (file.type === "application/pdf") {
            showToast("PDF is too large (Max size: 5MB)", "error");
          } else if (file.type.startsWith("image/")) {
            showToast("Image is too large (Max size: 2MB)", "error");
          }
        } else if (err.code === "file-invalid-type") {
          showToast("Only PDF or Image files are allowed", "error");
        }
      });
    });
  }
};

export const prepareUserCreatePayload = (userFormpayload: any) => {
  const payload = { ...userFormpayload };

  const isEmptyObject = (obj: any) => {
    console.log(obj);
    return (
      !obj || // null/undefined
      Object.values(obj).every(
        (val) =>
          val === false ||
          val === "" ||
          val === null ||
          val === undefined ||
          (Array.isArray(val) && val.length === 0)
      )
    );
  };

  if (isEmptyObject(payload.studentInfo)) {
    console.log("stduent");
    delete payload.studentInfo;
  }

  if (isEmptyObject(payload.employmentInfo)) {
    console.log("employee");
    delete payload.employmentInfo;
  }

  return payload;
};

export type FieldError = {
  field: keyof any; // string path compatible with react-hook-form
  message: string;
};

export const checkUserExistence = (
  usersList: UserFormType[],
  userFormDetails: userFormData
): FieldError[] => {
  const {
    personalInfo: { country, gstNumber, panEinNumber },
    contactInfo: { email, alternateEmail, phoneNumber, alternateNumber },
  } = userFormDetails;

  const errors: FieldError[] = [];

  if (country === "India") {
    if (usersList.some((u) => u.personalInfo.gstNumber === gstNumber)) {
      errors.push({
        field: "personalInfo.gstNumber",
        message: msg.gstRegistered,
      });
    }
    if (usersList.some((u) => u.personalInfo.panEinNumber === panEinNumber)) {
      errors.push({
        field: "personalInfo.panEinNumber",
        message: msg.panRegistered,
      });
    }
  }

  if (country === "United States") {
    if (usersList.some((u) => u.personalInfo.panEinNumber === panEinNumber)) {
      errors.push({
        field: "personalInfo.panEinNumber",
        message: msg.EinRegistered,
      });
    }
  }

  if (usersList.some((u) => u.contactInfo.email === email)) {
    errors.push({ field: "contactInfo.email", message: msg.emailRegistered });
  }

  if (
    alternateEmail &&
    usersList.some((u) => u.contactInfo.alternateEmail === alternateEmail)
  ) {
    errors.push({
      field: "contactInfo.alternateEmail",
      message: msg.emailRegistered,
    });
  }

  if (
    phoneNumber &&
    usersList.some((u) => u.contactInfo.phoneNumber === phoneNumber)
  ) {
    errors.push({
      field: "contactInfo.phoneNumber",
      message: msg.phoneNumberRegistered,
    });
  }

  if (
    alternateNumber &&
    usersList.some((u) => u.contactInfo.alternateNumber === alternateNumber)
  ) {
    errors.push({
      field: "contactInfo.alternateNumber",
      message: msg.phoneNumberRegistered,
    });
  }

  return errors;
};

export const handleCountryChange = <T extends Record<string, any>>(
  country: string,
  selectedCountry: string,
  name?: Path<T>,
  setError?: UseFormSetError<T>,
  clearErrors?: UseFormClearErrors<T>
) => {
  if (!setError || !clearErrors || !name) return;

  if (country === "India" && selectedCountry === "United States") {
    setError(name, {
      message: "Country mismatch, The chosen country is India in personalInfo",
    });
  } else if (country === "United States" && selectedCountry === "India") {
    setError(name, {
      message:
        "Country mismatch, The chosen country is United States in personalInfo",
    });
  } else {
    clearErrors(name);
  }
};
