

export const formConfigs = {
  students: {
    collection: "students",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "gender", label: "Gender", type: "radio", options: ["male", "female"], required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "standard", label: "Class standard", type: "number", required: true },
      { name: "section", label: "Class Section", type: "text", required: true },
      { name: "lastexam", label: "Last Exam", type: "text", required: true },
      { name: "obtainmarks", label: "Obtain Marks", type: "text", required: true },
      { name: "totalmarks", label: "Total Marks", type: "text", required: true },
      { name: "grade", label: "Grade", type: "text"},
      { name: "password", label: "Password", type: "password", required: true },
      { name: "confirmPassword", label: "Confirm Password", type: "password", required: true }
    ]
  },

  teachers: {
    collection: "teachers",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "gender", label: "Gender", type: "radio", options: ["male", "female"], required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "standard", label: "Teacher of which Class standard", type: "number", maxlength: "2", required: true },
      { name: "section", label: "Teacher of which Section", type: "text ", maxlength: "2", required: true },
      { name: "subject", label: "Teacher of which Subject", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true }
    ]
  },
  subjects: {
    collection: "subjects",
    fields: [
      { name: "name", label: "Subject Name", type: "text", required: true },
      { name: "section", label: "Student of which Section", type: "text ", maxlength: "2", required: true },
      { name: "standard", label: "Student of which Class standard", type: "number", maxlength: "2", required: true },
      { name: "group", label: "Select Group", type: "radio", options: ["Pre-Engineering", "General Science", "Pre-Medical"], required: true },

    ]
  },
  syllabus: {
    collection: "syllabus",
    fields: [
      { name: "group", label: "Group", type: "text", required: true },
      { name: "standard", label: "Class Standard", type: "text", required: true },
      { name: "section", label: "Section", type: "text", required: true }, 
      { name: "detailsofsyllabus", label: "Details of Requested Syllabus", type: "text", required: true },
   
    ]
  },
  school: {
    collection: "school",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "rollNumber", label: "Roll Number", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true },
    
    ]
  },
  class: {
    collection: "class",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "rollNumber", label: "Roll Number", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true }
    ]
  },
  fees: {
    collection: "fees",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "rollNumber", label: "Roll Number", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true },

    ]
  },
  addmission: {
    collection: "addmission",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "rollNumber", label: "Roll Number", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true }
    ]
  },
  exam: {
    collection: "exam",
    fields: [
      { name: "name", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "rollNumber", label: "Roll Number", type: "text", required: true },
      { name: "password", label: "Password", type: "password", required: true }
    ]
  },
};
