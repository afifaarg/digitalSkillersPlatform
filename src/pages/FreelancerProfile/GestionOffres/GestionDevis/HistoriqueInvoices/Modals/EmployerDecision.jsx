import React, { useEffect, useState } from "react";
import { Button, Space, Modal, Form, Input, message, Alert } from "antd";
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ResultModal from "../../../../../../components/ResultModal";
import {
  getListInvoiceAsync,
  updateInvoiceStatusAsync,
} from "../../../../../../store/features/gestionOffres/gestionOffresThunkAction";

const EmployerDecision = ({
  selectedInvoice,
  isDecisionModalVisible,
  setIsDecisionModalVisible,
}) => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const dispatch = useDispatch();
  const [decision, setDecision] = useState("");
  const handleDecisionSubmit = async (values) => {
    const formData = {
      invoice: selectedInvoice.id,
      is_accepted: decision === "accept",
      notes: decision === "request_update" ? values.update_request : "",
    };

    dispatch(updateInvoiceStatusAsync(formData, handleResponse));
  };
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
    setIsDecisionModalVisible(false);
    setDecision("");
    form.resetFields();
    dispatch(getListInvoiceAsync(id));
  };

  return (
    <div>
      <Modal
        title={`Make Decision - Invoice v${selectedInvoice?.version_number}`}
        open={isDecisionModalVisible}
        onCancel={() => {
          setIsDecisionModalVisible(false);
          setDecision("");
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={false}
        okText="Submit Decision"
      >
        <Form form={form} layout="vertical" onFinish={handleDecisionSubmit}>
          <Form.Item name="decision" label="Decision">
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button
                type={decision === "accept" ? "primary" : "default"}
                icon={<CheckCircleOutlined />}
                block
                onClick={() => setDecision("accept")}
              >
                Accept Invoice
              </Button>
              {selectedInvoice?.version_number == 3 ? (
                <Alert
                  message="Maximum number of updates reached (3) . You cannot request further updates. You can either accept or cancel the contract."
                  type="warning"
                  showIcon
                />
              ) : (
                <Button
                  type={decision === "request_update" ? "primary" : "default"}
                  icon={<ExclamationCircleOutlined />}
                  block
                  onClick={() => setDecision("request_update")}
                >
                  Request Update
                </Button>
              )}
            </Space>
          </Form.Item>

          {decision === "request_update" && (
            <Form.Item
              name="update_request"
              label="Update Request Details"
              rules={[
                {
                  required: true,
                  message: "Please provide details for the update request",
                },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Please specify what needs to be updated in this invoice..."
              />
            </Form.Item>
          )}
        </Form>
      </Modal>

      {modalVisible && (
        <ResultModal
          modalVisible={modalVisible}
          modalMessage={modalMessage}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
          modalType={modalType}
        />
      )}
    </div>
  );
};
export default EmployerDecision;
