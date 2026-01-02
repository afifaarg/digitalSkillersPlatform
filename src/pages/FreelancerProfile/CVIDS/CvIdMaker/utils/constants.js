export const INITIAL_DATA = {
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  summary: "",
  photo: null,
  experience: [{
    role: "",
    company: "",
    start_date: "",
    end_date: "",
    description: "",
  }],
  education: [{
    degree: "",
    institution: "",
    start_year: "",
    end_year: "",
  }],
  skills: [],
  languages: "",
  certifications: "",
};

export const DEMO_DATA = {
  ...INITIAL_DATA,
  name: "Jane Doe",
  title: "Frontend Developer",
  email: "jane@example.com",
  phone: "+213 5x xx xx xx",
  location: "Algiers, Algeria",
  summary: "Practical frontend developer with X years building responsive web apps. Experienced with JavaScript, React, and modern CSS.",
  skills: ["HTML", "CSS", "JavaScript"],
};

export const UPLOAD_PROPS = {
  name: "photo",
  listType: "picture",
  showUploadList: false,
  beforeUpload: (file) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return Upload.LIST_IGNORE;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error("Image must be smaller than 2MB!");
      return Upload.LIST_IGNORE;
    }
    return true;
  },
  customRequest: ({ file, onSuccess }) => {
    setTimeout(() => onSuccess("ok"), 0);
  },
};

export const PDF_CONFIG = {
  margin: 0.4,
  filename: "cv.pdf",
  image: { type: "jpeg", quality: 0.98 },
  html2canvas: { scale: 2, logging: false, useCORS: true },
  jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
};