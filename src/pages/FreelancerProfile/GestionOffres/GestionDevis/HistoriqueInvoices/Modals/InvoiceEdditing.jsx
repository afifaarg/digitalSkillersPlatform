import React, { useState } from "react";
import {
  Button,
  Space,
  Modal,
  Form,
  Input,
  message,
  Divider,
  InputNumber,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import { selectUpdateInvoiceFreelancer } from "../../../../../../store/features/gestionOffres/gestionOffresSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  getListInvoiceAsync,
  updateInvoiceFreelancerAsync,
} from "../../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ResultModal from "../../../../../../components/ResultModal";
import { useParams } from "react-router-dom";

const InvoiceEdditing = ({
  selectedInvoice,
  editableItems,
  employerDecision,
  setEditableItems,
  isEditModalVisible,
  setIsEditModalVisible,
}) => {
  const [editForm] = Form.useForm();
  const [showEditForm, setShowEditForm] = useState(false);
  const { id } = useParams();
  const calculateTotalAmount = () =>
    editableItems
      .reduce((total, item) => total + parseFloat(item.total_price || 0), 0)
      .toFixed(2);

  const handleRemoveItem = (index) => {
    const updatedItems = editableItems.filter((_, i) => i !== index);
    setEditableItems(updatedItems);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...editableItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };

    if (field === "quantity" || field === "unit_price") {
      updatedItems[index].total_price = (
        parseFloat(updatedItems[index].quantity || 0) *
        parseFloat(updatedItems[index].unit_price || 0)
      ).toFixed(2);
    }

    setEditableItems(updatedItems);
  };

  const handleAddItem = () => {
    setEditableItems([
      ...editableItems,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        unit_price: "0.00",
        total_price: "0.00",
      },
    ]);
  };

  const { loading, isError, data } = useSelector(selectUpdateInvoiceFreelancer);
  const dispatch = useDispatch();
  const handleReject = async () => {
    dispatch(
      updateInvoiceFreelancerAsync(
        selectedInvoice.id,
        {
          freelancer_response: "refused",
        },
        handleResponse
      )
    );
  };

  const handleAccept = () => {
    message.info("You accepted the employer's decision. You can now edit.");
    setShowEditForm(true);
  };

  const handleEditSubmit = async (values) => {
    const payload = {
      freelancer_response: "accepted",
      due_date: values.due_date,
      items: editableItems.map((item) => ({
        description: item.description,
        quantity: item.quantity,
        unit_price: item.unit_price,
      })),
    };
    dispatch(
      updateInvoiceFreelancerAsync(selectedInvoice.id, payload, handleResponse)
    );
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
    dispatch(getListInvoiceAsync(id));
  };
  return (
    <>
      <Modal
        title={`Invoice - v${selectedInvoice?.version_number}`}
        open={isEditModalVisible}
        onCancel={() => {
          setIsEditModalVisible(false);
          editForm.resetFields();
          setEditableItems([]);
          setShowEditForm(false);
        }}
        onOk={() => showEditForm && editForm.submit()}
        confirmLoading={loading}
        okButtonProps={{
          style: { display: showEditForm ? "inline-block" : "none" },
        }}
        width={700}
      >
        {!showEditForm && (
          <>
            <Divider orientation="left">Employer Decision</Divider>
            {employerDecision ? (
              <div style={{ marginBottom: 20 }}>
                <p>
                  <strong>Accepted:</strong>{" "}
                  {employerDecision.is_accepted ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Decided At:</strong>{" "}
                  {employerDecision.decided_at || "N/A"}
                </p>
                <p>
                  <strong>Notes:</strong> {employerDecision.notes || "No notes"}
                </p>
              </div>
            ) : (
              <p>No decision yet.</p>
            )}

            {!employerDecision?.is_accepted && (
              <Space style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button danger onClick={handleReject} loading={loading}>
                  Reject
                </Button>
                <Button type="primary" onClick={handleAccept}>
                  Accept and Edit
                </Button>
              </Space>
            )}
          </>
        )}

        {showEditForm && (
          <Form form={editForm} layout="vertical" onFinish={handleEditSubmit}>
            <Form.Item
              name="due_date"
              label="Due Date"
              rules={[{ required: true, message: "Please select due date" }]}
            >
              <Input type="date" />
            </Form.Item>

            <Divider>Invoice Items</Divider>

            <div style={{ marginBottom: 16 }}>
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={handleAddItem}
                block
              >
                Add Item
              </Button>
            </div>

            {editableItems.map((item, index) => (
              <div
                key={item.id || index}
                style={{
                  border: "1px solid #d9d9d9",
                  borderRadius: 6,
                  padding: 16,
                  marginBottom: 16,
                  position: "relative",
                }}
              >
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleRemoveItem(index)}
                  style={{ position: "absolute", right: 8, top: 8 }}
                  size="small"
                />

                <Space wrap style={{ width: "100%" }}>
                  <Form.Item label="Description" style={{ flex: 1 }}>
                    <Input
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, "description", e.target.value)
                      }
                      placeholder="Item description"
                    />
                  </Form.Item>

                  <Form.Item label="Quantity" style={{ width: 100 }}>
                    <InputNumber
                      value={item.quantity}
                      onChange={(value) =>
                        handleItemChange(index, "quantity", value)
                      }
                      min={1}
                      style={{ width: "100%" }}
                    />
                  </Form.Item>

                  <Form.Item label="Unit Price" style={{ width: 120 }}>
                    <InputNumber
                      value={item.unit_price}
                      onChange={(value) =>
                        handleItemChange(index, "unit_price", value)
                      }
                      min={0}
                      step={0.01}
                      precision={2}
                      style={{ width: "100%" }}
                      prefix="$"
                    />
                  </Form.Item>

                  <Form.Item label="Total" style={{ width: 120 }}>
                    <Input
                      value={`$${item.total_price}`}
                      disabled
                      style={{ width: "100%", fontWeight: "bold" }}
                    />
                  </Form.Item>
                </Space>
              </div>
            ))}

            <Divider />
            <div
              style={{
                textAlign: "right",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              Total Amount: ${calculateTotalAmount()}
            </div>
          </Form>
        )}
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
    </>
  );
};

export default InvoiceEdditing;
