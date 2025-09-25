import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  Row,
  Typography,
  Form,
  Input,
  DatePicker,
  Select,
  Modal,
} from "antd";
import {
  EditOutlined,
  PlusOutlined,
  DeleteOutlined,
  CalendarOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectFreelancerProfile } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../../customHooks/useToken";
import {
  addCertificationAsync,
  deleteCertificationAsync,
  updateCertificationAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import ResultModal from "../../../../components/ResultModal";
import dayjs from "dayjs";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import { profileFreelancerAsync } from "../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import CertificationFormModal from "./components/CertificationFormModal";

const { Text } = Typography;
const { Option } = Select;

// Certification options (you can move this to a constants file)
const CERTIFICATION_OPTIONS = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional",
  "Microsoft Certified: Azure Administrator",
  "PMP - Project Management Professional",
  "Certified ScrumMaster",
  "CISSP - Certified Information Systems Security Professional",
  "ITIL Foundation",
  "Salesforce Certified Administrator",
  "Oracle Java Certifications",
  "Cisco CCNA",
  "Other",
];

const Certifications = () => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [currentCertification, setCurrentCertification] = useState(null);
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
      issue_date: formatDateOnly(values.issue_date),
    };
    dispatch(addCertificationAsync(payload, handleResponse));
    setOpenEditModal(false);
  };

  const handleEdit = (values) => {
    const user_id = getIdUser();
    const payload = {
      freelancer: user_id,
      id: currentCertification.id,
      ...values,
      issue_date: formatDateOnly(values.issue_date),
    };
    dispatch(updateCertificationAsync(payload, handleResponse));
    setOpenEditModal(false);
    setCurrentCertification(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteCertificationAsync({ id }, handleResponse));
  };

  const openModal = (certification) => {
    setCurrentCertification(certification || null);
    setOpenEditModal(true);
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <Card
      title="Certifications"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}>
          Ajouter une certification
        </Button>
      }
      style={{ borderRadius: 8 }}>
      {profileData.certifications?.length > 0 ? (
        <Row gutter={[16, 16]}>
          {profileData.certifications.map((cert) => (
            <Col xs={24} sm={12} lg={8} key={cert.id}>
              <Card
                size="small"
                style={{ textAlign: "center" }}
                actions={[
                  <EditOutlined onClick={() => openModal(cert)} />,
                  <DeleteOutlined onClick={() => handleDelete(cert.id)} />,
                ]}>
                <SafetyCertificateOutlined
                  style={{
                    fontSize: "32px",
                    color: "#1890ff",
                    marginBottom: 16,
                  }}
                />
                <br />
                <Text strong>{cert.name}</Text>
                <br />
                <Text type="secondary">{cert.issuing_organization}</Text>
                <br />
                <Text type="secondary">
                  <CalendarOutlined /> {formatDate(cert.issue_date)}
                </Text>
                {cert.credential_url && (
                  <>
                    <br />
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                      <a
                        href={cert.credential_url}
                        target="_blank"
                        rel="noopener noreferrer">
                        View Credential
                      </a>
                    </Text>
                  </>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <Text type="secondary">Aucune certification ajoutée</Text>
          <br />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
            style={{ marginTop: 16 }}>
            Ajouter votre première certification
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
        <CertificationFormModal
          visible={openEditModal}
          onCancel={() => setOpenEditModal(false)}
          onSubmit={currentCertification ? handleEdit : handleAdd}
          initialValues={currentCertification || {}}
        />
      )}
    </Card>
  );
};

export default Certifications;
