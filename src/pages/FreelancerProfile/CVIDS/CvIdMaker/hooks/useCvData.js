import { useState, useCallback } from "react";
import { message } from "antd";
import { INITIAL_DATA } from "../utils/constants";

export const useCvData = (initialData) => {
  const [data, setData] = useState(initialData);

  const updateField = useCallback((field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateExperience = useCallback((index, field, value) => {
    setData(prev => {
      const newExperience = [...prev.experience];
      newExperience[index] = { ...newExperience[index], [field]: value };
      return { ...prev, experience: newExperience };
    });
  }, []);

  const updateEducation = useCallback((index, field, value) => {
    setData(prev => {
      const newEducation = [...prev.education];
      newEducation[index] = { ...newEducation[index], [field]: value };
      return { ...prev, education: newEducation };
    });
  }, []);

  const addSkill = useCallback((skill) => {
    const trimmedSkill = skill.trim();
    if (trimmedSkill && !data.skills.includes(trimmedSkill)) {
      setData(prev => ({
        ...prev,
        skills: [...prev.skills, trimmedSkill]
      }));
    }
  }, [data.skills]);

  const removeSkill = useCallback((index) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  }, []);

  const addExperience = useCallback((index) => {
    setData(prev => ({
      ...prev,
      experience: [
        ...prev.experience.slice(0, index),
        { ...INITIAL_DATA.experience[0] },
        ...prev.experience.slice(index),
      ],
    }));
  }, []);

  const duplicateExperience = useCallback((index) => {
    setData(prev => ({
      ...prev,
      experience: [
        ...prev.experience.slice(0, index + 1),
        { ...prev.experience[index] },
        ...prev.experience.slice(index + 1),
      ],
    }));
  }, []);

  const removeExperience = useCallback((index) => {
    if (data.experience.length <= 1) {
      message.warning("At least one experience entry is required");
      return;
    }
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  }, [data.experience.length]);

  const addEducation = useCallback((index) => {
    setData(prev => ({
      ...prev,
      education: [
        ...prev.education.slice(0, index),
        { ...INITIAL_DATA.education[0] },
        ...prev.education.slice(index),
      ],
    }));
  }, []);

  const removeEducation = useCallback((index) => {
    if (data.education.length <= 1) {
      message.warning("At least one education entry is required");
      return;
    }
    setData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  }, [data.education.length]);

  const resetData = useCallback(() => {
    setData(INITIAL_DATA);
  }, []);

  return {
    data,
    setData,
    updateField,
    updateExperience,
    updateEducation,
    addSkill,
    removeSkill,
    addExperience,
    duplicateExperience,
    removeExperience,
    addEducation,
    removeEducation,
    resetData,
  };
};