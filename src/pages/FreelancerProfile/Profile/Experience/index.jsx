import React, { useState } from "react";
import { Button, Card, Col, Row, Typography, Input } from "antd";
import {
  EditOutlined,
  PlusOutlined,
  DeleteOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectFreelancerProfile } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../../customHooks/useToken";
import {
  addExperienceAsync,
  deleteExperienceAsync,
  updateExperienceAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import ResultModal from "../../../../components/ResultModal";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import { profileFreelancerAsync } from "../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import ExperienceFormModal from "./components/ExperienceFormModal";

const { Text } = Typography;
const { TextArea } = Input;

const Experience = () => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [currentExperience, setCurrentExperience] = useState(null);
  const { data: profileData } = useSelector(selectFreelancerProfile);
  const dispatch = useDispatch();
  const { getIdUser } = useToken();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Error occurred. Please check your information."
      );
    } else {
      showModal("success", "Operation completed successfully!");
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    dispatch(profileFreelancerAsync(getIdUser()));
  };

  const handleAdd = (values) => {
    const user_id = getIdUser();
    const payload = {
      freelancer: user_id,
      ...values,
      start_date: formatDateOnly(values.start_date),
      end_date: values.end_date ? formatDateOnly(values.end_date) : null,
      current: values.current || false,
    };
    dispatch(addExperienceAsync(payload, handleResponse));
    setOpenEditModal(false);
  };

  const handleEdit = (values) => {
    const user_id = getIdUser();
    const payload = {
      freelancer: user_id,
      id: currentExperience.id,
      ...values,
      start_date: formatDateOnly(values.start_date),
      end_date: values.end_date ? formatDateOnly(values.end_date) : null,
      current: values.current || false,
    };
    dispatch(updateExperienceAsync(payload, handleResponse));
    setOpenEditModal(false);
    setCurrentExperience(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteExperienceAsync({ id }, handleResponse));
  };

  const openModal = (experience) => {
    setCurrentExperience(experience || null);
    setOpenEditModal(true);
  };

  const formatDate = (date) => {
    if (!date) return "Present";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <Card
      title="Work Experience"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}>
          Add Experience
        </Button>
      }>
      {profileData.work_experiences?.length > 0 ? (
        <Row gutter={[16, 16]}>
          {profileData.work_experiences.map((exp) => (
            <Col xs={24} md={12} key={exp.id}>
              <Card
                size="small"
                style={{ borderTop: "3px solid #1890ff" }}
                actions={[
                  <EditOutlined onClick={() => openModal(exp)} />,
                  <DeleteOutlined onClick={() => handleDelete(exp.id)} />,
                ]}>
                <Text strong>{exp.position}</Text>
                <br />
                <Text>{exp.company}</Text>
                <br />
                <Text type="secondary">
                  <CalendarOutlined /> {formatDate(exp.start_date)} -{" "}
                  {exp.current ? "Present" : formatDate(exp.end_date)}
                </Text>
                {exp.description && (
                  <>
                    <br />
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                      {exp.description}
                    </Text>
                  </>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <Text type="secondary">No work experience added</Text>
          <br />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
            style={{ marginTop: 16 }}>
            Add your first work experience
          </Button>
        </div>
      )}

      {modalVisible && (
        <ResultModal
          modalVisible={modalVisible}
          modalMessage={modalMessage}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
          modalType={modalType}
        />
      )}

      {openEditModal && (
        <ExperienceFormModal
          visible={openEditModal}
          onCancel={() => setOpenEditModal(false)}
          onSubmit={currentExperience ? handleEdit : handleAdd}
          initialValues={currentExperience || {}}
        />
      )}
    </Card>
  );
};

export default Experience;
