import React, { useRef, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { Layout, Row, Col, Card, Spin } from "antd";
import { useCvData } from "./hooks/useCvData";
import { useCvOperations } from "./hooks/useCvOperations";
import HeaderSection from "./components/HeaderSection";
import CvForm from "./components/CvForm";
import CvPreview from "./components/CvPreview";
import FooterTip from "./components/FooterTip";
import PreviewFooter from "./components/PreviewFooter";
import { INITIAL_DATA, DEMO_DATA } from "./utils/constants";
import { layoutStyle, loadingLayoutStyle } from "./styles";
import { getListCvAsync } from "../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectListeCv } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";

const CvIdMaker = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const cvAreaRef = useRef(null);

  const { data: cvs, loading: cvLoading } = useSelector(selectListeCv);
  const isEditing = !!id;
  const currentCv = cvs?.[0] || null;

  const {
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
  } = useCvData(INITIAL_DATA);

  // Create formatCvData function with proper memoization
  const formatCvData = useCallback((cvData) => {
    if (!cvData) return INITIAL_DATA;

    return {
      ...INITIAL_DATA,
      // Map your API data to form structure
      personalInfo: {
        name: cvData.name || "",
        title: cvData.title || "",
        email: cvData.email || "",
        phone: cvData.phone || "",
        address: cvData.address || "",
        photo: cvData.photo || "",
        summary: cvData.summary || "",
      },
      experiences: cvData.experiences || [],
      education: cvData.education || [],
      skills: cvData.skills || [],
      // Add other mappings as needed
    };
  }, []);

  const { handleSave, downloadPDF, handlePhotoUpload } = useCvOperations({
    data,
    isEditing,
    id,
    cvAreaRef,
    currentCv,
    setData,
    resetData,
  });

  // Fetch CV data for editing
  useEffect(() => {
    if (id) {
      dispatch(getListCvAsync(id));
    } else {
      setData(DEMO_DATA);
    }
  }, [id, dispatch, setData]);

  // Format and set CV data when editing
  useEffect(() => {
    if (currentCv && isEditing) {
      const formattedData = formatCvData(currentCv);
      setData(formattedData);
    }
  }, [currentCv, isEditing, setData, formatCvData]);

  // Loading state
  if (cvLoading) {
    return (
      <Layout style={loadingLayoutStyle}>
        <Spin size="large" />
      </Layout>
    );
  }

  const handleReset = () => {
    if (isEditing && currentCv) {
      const formattedData = formatCvData(currentCv);
      setData(formattedData);
    } else {
      resetData();
    }
  };

  const handleSkillInput = (skill) => {
    if (skill && !data.skills.includes(skill)) {
      addSkill(skill);
    }
  };

  return (
    <Layout style={layoutStyle}>
      <Layout.Content style={{ padding: "24px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <HeaderSection
            isEditing={isEditing}
            navigate={navigate}
            handleReset={handleReset}
            downloadPDF={downloadPDF}
            cvLoading={cvLoading}
          />
          <Row gutter={24}>
            <Col xs={24} lg={12}>
              <CvForm
                data={data}
                onValuesChange={updateField}
                onPhotoUpload={handlePhotoUpload}
                onSkillInput={handleSkillInput}
                onSkillRemove={removeSkill}
                onExperienceUpdate={updateExperience}
                onEducationUpdate={updateEducation}
                onAddExperience={addExperience}
                onDuplicateExperience={duplicateExperience}
                onRemoveExperience={removeExperience}
                onAddEducation={addEducation}
                onRemoveEducation={removeEducation}
              />
            </Col>
            <Col xs={24} lg={12}>
              <div ref={cvAreaRef}>
                <CvPreview data={data} />
              </div>
              <PreviewFooter />
            </Col>
          </Row>
          <FooterTip />
        </div>
      </Layout.Content>
    </Layout>
  );
};

export default CvIdMaker;
