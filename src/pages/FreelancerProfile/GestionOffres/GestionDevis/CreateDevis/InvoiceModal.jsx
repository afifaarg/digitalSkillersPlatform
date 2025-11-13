import React, { useState } from "react";
import {
  Card,
  Button,
  Input,
  Modal,
  Form,
  InputNumber,
  DatePicker,
  Space,
  message,
  Select,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import Typography from "antd/es/typography/Typography";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import {
  getListInvoiceAsync,
  submitInvoiceAsync,
} from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { selectSubmitInvoice } from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import { useParams } from "react-router-dom";
import ResultModal from "../../../../../components/ResultModal";

const { TextArea } = Input;
const { Text } = Typography;
const { Option } = Select;

const InvoiceModal = ({ showDevisModal, setShowDevisModal }) => {
  const { loading } = useSelector(selectSubmitInvoice);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [invoiceItems, setInvoiceItems] = useState([
    { description: "", quantity: 1, unit_price: 0, amount: 0 },
  ]);

  const calculateTotal = () =>
    invoiceItems.reduce((sum, item) => sum + item.amount, 0);

  const handleAddInvoiceItem = () => {
    setInvoiceItems([
      ...invoiceItems,
      { description: "", quantity: 1, unit_price: 0, amount: 0 },
    ]);
  };

  const handleRemoveInvoiceItem = (index) => {
    const newItems = [...invoiceItems];
    newItems.splice(index, 1);
    setInvoiceItems(newItems);
  };

  const handleInvoiceItemChange = (index, field, value) => {
    const newItems = [...invoiceItems];
    newItems[index][field] = value;

    if (field === "quantity" || field === "unit_price") {
      newItems[index].amount =
        (newItems[index].quantity || 0) * (newItems[index].unit_price || 0);
    }

    setInvoiceItems(newItems);
  };
  const handleSubmit = (values) => {
    const invoiceData = {
      work_contract: id,
      parent_invoice: null,
      due_date: values.due_date.format("YYYY-MM-DD"),
      status: "pending",
      items: invoiceItems.map(({ description, quantity, unit_price }) => ({
        description,
        quantity,
        unit_price,
      })),
    };

    dispatch(submitInvoiceAsync(invoiceData, handleResponse));
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      showModal("error", error || "Failed to submit invoice");
    } else {
      showModal("success", "Invoice submitted successfully!");
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setShowDevisModal(false);
    dispatch(getListInvoiceAsync(id));
  };

  return (
    <>
      <Modal
        title="Create Invoice"
        open={showDevisModal}
        onCancel={() => setShowDevisModal(false)}
        footer={null}
        width={800}
        className="invoice-modal">
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Card title="Invoice Items" style={{ marginBottom: 24 }}>
            <table style={{ width: "100%" }} className="invoice-table">
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 16px" }}>
                    Description
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 16px" }}>
                    Quantity
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 16px" }}>
                    Unit Price ($)
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 16px" }}>
                    Amount ($)
                  </th>
                  <th style={{ width: 50 }}></th>
                </tr>
              </thead>
              <tbody>
                {invoiceItems.map((item, index) => (
                  <tr key={index}>
                    <td style={{ padding: "12px 16px" }}>
                      <Input
                        placeholder="Item description"
                        value={item.description}
                        onChange={(e) =>
                          handleInvoiceItemChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td style={{ textAlign: "right", padding: "12px 16px" }}>
                      <InputNumber
                        min={1}
                        value={item.quantity}
                        onChange={(value) =>
                          handleInvoiceItemChange(index, "quantity", value)
                        }
                        style={{ width: "100%" }}
                      />
                    </td>
                    <td style={{ textAlign: "right", padding: "12px 16px" }}>
                      <InputNumber
                        min={0}
                        step={10}
                        value={item.unit_price}
                        onChange={(value) =>
                          handleInvoiceItemChange(index, "unit_price", value)
                        }
                        style={{ width: "100%" }}
                      />
                    </td>
                    <td style={{ textAlign: "right", padding: "12px 16px" }}>
                      ${item.amount.toLocaleString()}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {invoiceItems.length > 1 && (
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => handleRemoveInvoiceItem(index)}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5} style={{ padding: "12px 16px" }}>
                    <Button
                      type="dashed"
                      onClick={handleAddInvoiceItem}
                      block
                      icon={<PlusOutlined />}>
                      Add Item
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={3}
                    style={{ textAlign: "right", padding: "16px" }}>
                    <Text strong>Total:</Text>
                  </td>
                  <td style={{ textAlign: "right", padding: "16px" }}>
                    <Text strong className="text-lg">
                      ${calculateTotal().toLocaleString()}
                    </Text>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </Card>

          <Form.Item
            name="due_date"
            label="Payment Due Date"
            rules={[{ required: true, message: "Please select a due date" }]}>
            <DatePicker
              style={{ width: "100%" }}
              disabledDate={(current) =>
                current && current < dayjs().startOf("day")
              }
            />
          </Form.Item>

          <Form.Item style={{ textAlign: "right", marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setShowDevisModal(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Submit Invoice
              </Button>
            </Space>
          </Form.Item>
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
    </>
  );
};

export default InvoiceModal;
