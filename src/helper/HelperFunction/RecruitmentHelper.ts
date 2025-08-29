export const positions = [
  { label: "Frontend Developer", value: "Frontend Developer" },
  { label: "Backend Developer", value: "Backend Developer" },
  { label: "UI/UX Designer", value: "UI/UX Designer" },
  { label: "QA Engineer", value: "QA Engineer" },
];

export const educationOptions = [
  { label: "High School", value: "High School" },
  { label: "Bachelor's Degree", value: "Bachelor's Degree" },
  { label: "Master's Degree", value: "Master's Degree" },
  { label: "PhD", value: "PhD" },
];


export const skillOptions = [
  { label: "JavaScript", value: "JavaScript" },
  { label: "React", value: "React" },
  { label: "Node.js", value: "Node.js" },
  { label: "TypeScript", value: "TypeScript" },
  { label: "Python", value: "Python" },
  { label: "Java", value: "Java" },
  { label: "SQL", value: "SQL" },
  { label: "AWS", value: "AWS" },
  { label: "Docker", value: "Docker" },
  { label: "UI/UX Design", value: "UI/UX Design" },
];

export const recruitmentFormFields = [
  {
    type: "input",
    name: "fullName",
    label: "Full Name",
    placeholder: "Enter your full name",
  },
  {
    type: "input",
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
  },
  {
    type: "input",
    name: "phone",
    label: "Phone",
    placeholder: "Enter your phone number",
  },
  {
    type: "dropdown",
    name: "position",
    label: "Position",
    placeholder: "Select position",
    options: positions,
  },
  {
    type: "input",
    name: "experience",
    label: "Experience (years)",
    placeholder: "Enter your experience",
  },
  {
    type: "dropdown",
    name: "education",
    label: "Education",
    placeholder: "Select education",
    options: educationOptions,
  },
  {
    type: "multiselect",
    name: "skills",
    label: "Skills",
    placeholder: "Select your skills",
    options: skillOptions,
  },
  {
    type: "input",
    name: "expectedSalary",
    label: "Expected Salary",
    placeholder: "Enter expected salary",
  },
  {
    type: "input",
    name: "noticePeriod (months)",
    label: "Notice Period",
    placeholder: "Enter notice period",
  },
  {
    type: "input",
    name: "resumeLink",
    label: "Resume Link",
    placeholder: "Paste your resume link",
  },
  {
    type: "textarea",
    name: "coverLetter",
    label: "Cover Letter",
    placeholder: "Write your cover letter",
    rows: 3,
    cols: 30,
  },
  {
    type: "input",
    name: "location",
    label: "Location",
    placeholder: "Enter your location",
  },
];