export const validationRegex = {
  name: /^[a-zA-Z\s]+$/,
  dealerCode: /^[a-zA-Z0-9]+$/,
    password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|org|net|in|edu|gov)$/,
  GST: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  city: /^[a-zA-Z\s]+$/,
  pincode: /^[0-9]{6}$/,
  region: /^[a-zA-Z\s]+$/,
    PAN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  EIN: /^[0-9]{2}-[0-9]{7}$/,
    studentId: /^[A-Z0-9]{6,12}$/,  
  enrollmentNumber: /^[0-9]{6,15}$/,  
    indianMobileNumber: /^[6-9]\d{9}$/, 
  usMobileNumber: /^\(?([0-9]{3})\)?[-.●]?([0-9]{3})[-.●]?([0-9]{4})$/, 
    indianZipCode: /^[1-9][0-9]{5}$/,        // e.g., 600001
  usZipCode: /^\d{5}(-\d{4})?$/,           // e.g., 12345 or 12345-6789

};
