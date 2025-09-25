import React, { useEffect, useState } from "react";
import { Button, Card, Col, Row, Typography } from "antd";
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
  addEducationAsync,
  deleteEducationAsync,
  updateEducationAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import ResultModal from "../../../../components/ResultModal";
import EducationFormModal from "./components/EducationFormModal";
import dayjs from "dayjs";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import { profileFreelancerAsync } from "../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const { Text } = Typography;
const Education = () => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [currentEducation, setCurrentEducation] = useState(null); // for editing
  const { data: profileData } = useSelector(selectFreelancerProfile);
  const dispatch = useDispatch();
  const { getIdUser } = useToken();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(""); // 'success' or 'error'
  const [modalMessage, setModalMessage] = useState("");
  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Error Occured Please check your information."
      );
    } else {
      showModal(
        "success",
        "Operation successful! You can now login with your credentials."
      );
    }
  };
  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };
  const closeModal = () => {
    dispatch(profileFreelancerAsync(getIdUser()));
  };
  const handleAdd = (values) => {
    console.log(values);
    console.log("date is ", formatDateOnly(values.end_date));
    const user_id = getIdUser();
    const payload = {
      freelancer: user_id,
      ...values,
      start_date: formatDateOnly(values.start_date),
      end_date: formatDateOnly(values.end_date),
    };
    dispatch(addEducationAsync(payload, handleResponse));
    setOpenEditModal(false);
  };

  const handleEdit = (values) => {
    const user_id = getIdUser();
    const payload = {
      freelancer: user_id,
      id: currentEducation.id,
      ...values,
      start_date: formatDateOnly(values.start_date),
      end_date: formatDateOnly(values.end_date),
    };
    dispatch(updateEducationAsync(payload, handleResponse));
    setOpenEditModal(false);
    setCurrentEducation(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteEducationAsync({ id }));
  };

  const openModal = (education) => {
    setCurrentEducation(education || null);
    setOpenEditModal(true);
  };

  return (
    <Card
      title="Formation"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}>
          Ajouter une formation
        </Button>
      }>
      {profileData.educations?.length > 0 ? (
        <Row gutter={[16, 16]}>
          {profileData.educations.map((edu) => (
            <Col xs={24} md={12} key={edu.id}>
              <Card
                size="small"
                style={{ borderTop: "3px solid #52c41a" }}
                actions={[
                  <EditOutlined onClick={() => openModal(edu)} />,
                  <DeleteOutlined onClick={() => handleDelete(edu.id)} />,
                ]}>
                <Text strong>{edu.degree}</Text>
                <br />
                <Text>{edu.institution}</Text>
                <br />
                <Text type="secondary">{edu.field_of_study}</Text>
                <br />
                <Text type="secondary">
                  <CalendarOutlined />{" "}
                  {new Date(edu.start_date).toLocaleDateString()} -{" "}
                  {new Date(edu.end_date).toLocaleDateString()}
                </Text>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <Text type="secondary">Aucune formation ajoutée</Text>
          <br />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
            style={{ marginTop: 16 }}>
            Ajouter votre première formation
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
      {/* Modal for add/edit form */}
      {openEditModal && (
        <EducationFormModal
          visible={openEditModal}
          onCancel={() => setOpenEditModal(false)}
          onSubmit={currentEducation ? handleEdit : handleAdd}
          initialValues={currentEducation || {}}
        />
      )}
    </Card>
  );
};
export default Education;
