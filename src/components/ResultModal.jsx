import { Modal } from "antd";
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
const ResultModal = ({
  modalVisible,
  modalMessage,
  closeModal,
  setModalVisible,
  modalType,
}) => {
  return (
    <Modal
      open={modalVisible}
      onOk={() => {
        closeModal();
        setModalVisible(false);
      }}
      onCancel={() => {
        closeModal();
        setModalVisible(false);
      }}
      cancelButtonProps={
        modalType === "success" ? { style: { display: "none" } } : {}
      }
      okText={modalType === "success" ? "OK" : "Try Again"}
      closable={false}
      maskClosable={false}>
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        {modalType === "success" ? (
          <CheckCircleOutlined
            style={{
              fontSize: "48px",
              color: "#52c41a",
              marginBottom: "16px",
            }}
          />
        ) : (
          <ExclamationCircleOutlined
            style={{
              fontSize: "48px",
              color: "#ff4d4f",
              marginBottom: "16px",
            }}
          />
        )}
        <p>{modalMessage}</p>
      </div>
    </Modal>
  );
};

export default ResultModal;
