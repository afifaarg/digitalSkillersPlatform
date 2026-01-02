import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { message } from "antd";
import html2pdf from "html2pdf.js";
import { INITIAL_DATA } from "../utils/constants";
import { PDF_CONFIG } from "../utils/constants";
import { createCvAsync, updateCvAsync } from "../../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

export const useCvOperations = ({
  data,
  isEditing,
  id,
  cvAreaRef,
  currentCv,
  setData,
  resetData,
}) => {
  const dispatch = useDispatch();

  const formatCvData = useCallback((cv) => ({
    name: cv.name || "",
    title: cv.title || "",
    email: cv.email || "",
    phone: cv.phone || "",
    location: cv.location || "",
    website: cv.website || "",
    summary: cv.summary || "",
    photo: cv.photo || null,
    experience: cv.experience?.length > 0 
      ? cv.experience.map(exp => ({
          role: exp.role || "",
          company: exp.company || "",
          start_date: exp.start_date || "",
          end_date: exp.end_date || "",
          description: exp.description || "",
        }))
      : [{ ...INITIAL_DATA.experience[0] }],
    education: cv.education?.length > 0
      ? cv.education.map(edu => ({
          degree: edu.degree || "",
          institution: edu.institution || "",
          start_year: edu.start_year || "",
          end_year: edu.end_year || "",
        }))
      : [{ ...INITIAL_DATA.education[0] }],
    skills: cv.skills || [],
    languages: cv.languages || "",
    certifications: cv.certifications || "",
  }), []);

  const handleSave = useCallback(async () => {
    try {
      if (isEditing) {
         dispatch(updateCvAsync({ id, ...data }));
        message.success("CV updated successfully");
      } else {
         dispatch(createCvAsync(data));
        message.success("CV created successfully");
      }
      return true;
    } catch (error) {
      message.error("Error saving CV");
      console.error("Save error:", error);
      return false;
    }
  }, [dispatch, id, data, isEditing]);

  const downloadPDF = useCallback(async () => {
    const saved = await handleSave();
    if (!saved || !cvAreaRef.current) return;

    const element = cvAreaRef.current;
    const opt = {
      ...PDF_CONFIG,
      filename: `${data.name || "cv"}.pdf`.replace(/\s+/g, "_").toLowerCase(),
    };

    element.style.width = "8.27in";
    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .finally(() => {
        element.style.width = "";
      });
  }, [handleSave, data.name, cvAreaRef]);

  const handlePhotoUpload = useCallback((info) => {
    if (info.file.status === "done") {
      const reader = new FileReader();
      reader.onload = (e) => setData(prev => ({ ...prev, photo: e.target.result }));
      reader.readAsDataURL(info.file.originFileObj);
    } else if (info.file.status === "removed") {
      setData(prev => ({ ...prev, photo: null }));
    }
  }, [setData]);

  const handleReset = useCallback(() => {
    if (isEditing && currentCv) {
      const formattedData = formatCvData(currentCv);
      setData(formattedData);
    } else {
      resetData();
    }
    message.info("Form has been reset");
  }, [isEditing, currentCv, formatCvData, setData, resetData]);

  return {
    formatCvData,
    handleSave,
    downloadPDF,
    handlePhotoUpload,
    handleReset,
  };
};