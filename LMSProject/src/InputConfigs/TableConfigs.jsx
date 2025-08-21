// listConfig.js
export const listConfigs = {
  students: {
    collection: "students",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "standard", label: "Class standard" },
      { key: "section", label: "Class Section" }
    ]
  },

  teachers: {
    collection: "teachers",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "standard", label: "Standard" },
      { key: "section", label: "Section" },
      { key: "subject", label: "subject" },
    ]
  },
  subjects: {
    collection: "subjects",
    columns: [
    { key: "name", label: "First Name" },
      { key: "section", label: "Students Section" },
      { key: "standard", label: "Students Gection" },
      { key: "group", label: "Group" },
    ]
  },
  syllabus: {
    collection: "syllabus",
    columns: [
      { key: "group", label: "User Group" },
      { key: "standard", label: "User Class" },
      { key: "section", label: "Section" },
      { key: "syllabus", label: "Download Syllabus" },
    ]
  },
  school: {
    collection: "school",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "class.standard", label: "Standard" },
      { key: "class.section", label: "Section" }
    ]
  },
  class: {
    collection: "class",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "class.standard", label: "Standard" },
      { key: "class.section", label: "Section" }
    ]
  },
  fees: {
    collection: "fees",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "class.standard", label: "Standard" },
      { key: "class.section", label: "Section" }
    ]
  },
  addmission: {
    collection: "addmission",
    columns: [
      { key: "name", label: "First Name" },
      { key: "lastName", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "gender", label: "Gender" },
      { key: "phone", label: "Phone" },
      { key: "class.standard", label: "Standard" },
      { key: "class.section", label: "Section" }
    ]
  },
  exam: {
    collection: "exam",
    columns: [
      { key: "exam", label: "Exam" },
      { key: "date", label: "Date" },
      { key: "standard", label: "standard" },
      { key: "section", label: "section" },
      { key: "duration", label: "duration" },
    ]
  },
};
