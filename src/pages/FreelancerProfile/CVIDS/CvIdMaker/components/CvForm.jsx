import React from "react";
import { Form } from "antd";
import PersonalInfoSection from "./FormSections/PersonalInfoSection";
import ExperienceSection from "./FormSections/ExperienceSection";
import EducationSection from "./FormSections/EducationSection";
import SkillsSection from "./FormSections/SkillsSection";
import CertificationsSection from "./FormSections/CertificationsSection";

const CvForm = ({
  data,
  onValuesChange,
  onPhotoUpload,
  onSkillInput,
  onSkillRemove,
  onExperienceUpdate,
  onEducationUpdate,
  onAddExperience,
  onDuplicateExperience,
  onRemoveExperience,
  onAddEducation,
  onRemoveEducation,
}) => {
  const [form] = Form.useForm();

  return (
    <Form
      form={form}
      layout="vertical"
      onValuesChange={onValuesChange}
      initialValues={data}
    >
      <PersonalInfoSection
        onPhotoUpload={onPhotoUpload}
        onUpdate={onValuesChange}
        photo={data.photo}
      />
      <ExperienceSection
        experiences={data.experience}
        onUpdate={onExperienceUpdate}
        onAdd={onAddExperience}
        onDuplicate={onDuplicateExperience}
        onRemove={onRemoveExperience}
      />
      <EducationSection
        education={data.education}
        onUpdate={onEducationUpdate}
        onAdd={onAddEducation}
        onRemove={onRemoveEducation}
      />
      <SkillsSection
        skills={data.skills}
        onSkillInput={onSkillInput}
        onSkillRemove={onSkillRemove}
      />
      <CertificationsSection />
    </Form>
  );
};

export default React.memo(CvForm);
