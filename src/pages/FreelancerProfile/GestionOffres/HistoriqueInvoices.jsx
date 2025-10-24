import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Dropdown,
  Tag,
  Space,
  Card,
  Spin,
  Empty,
  Alert,
  Modal,
  Form,
  Input,
  Descriptions,
  message,
  List,
  Divider,
  InputNumber,
} from "antd";
import {
  PrinterOutlined,
  EyeOutlined,
  MoreOutlined,
  ReloadOutlined,
  EditOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectGetListInvoices } from "../../../store/features/gestionOffres/gestionOffresSlice";
import { getListInvoiceAsync, updateInvoiceStatusAsync } from "../../../store/features/gestionOffres/gestionOffresThunkAction";
import useToken from "../../../customHooks/useToken";
import ResultModal from "../../../components/ResultModal";

const HistoriqueInvoices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDecisionModalVisible, setIsDecisionModalVisible] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [decision, setDecision] = useState(""); // "accept" or "request_update"
  const [editableItems, setEditableItems] = useState([]);

  // Get user role from localStorage
  const { getUserRole} = useToken();
  const userRole = getUserRole();
  const isEmployer = userRole.toLowerCase() === "employer";
  const isFreelancer = userRole.toLowerCase() === "freelancer";

  const {
    data: invoiceData,
    isError,
    loading,
    success,
  } = useSelector(selectGetListInvoices);

  useEffect(() => {
    dispatch(getListInvoiceAsync(id));
  }, [dispatch, id]);

  const handleRetry = () => {
    dispatch(getListInvoiceAsync(id));
  };

  // Function to handle print action
  const handlePrint = (invoice) => {
    console.log("Printing invoice:", invoice.id);
    message.success(`Printing invoice v${invoice.version_number}`);
    
    const printWindow = window.open('', '_blank');
    const itemsHtml = invoice.items.map(item => `
      <tr>
        <td>${item.description}</td>
        <td>${item.quantity}</td>
        <td>$${item.unit_price}</td>
        <td>$${item.total_price}</td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice v${invoice.version_number}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
            .details { margin: 20px 0; }
            .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .items-table th, .items-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            .items-table th { background-color: #f5f5f5; }
            .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
            .footer { margin-top: 30px; text-align: center; color: #666; }
            .role-badge { position: absolute; top: 10px; right: 10px; background: #f0f0f0; padding: 5px 10px; border-radius: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="role-badge">Printed by: ${userRole}</div>
          <div class="header">
            <h1>INVOICE v${invoice.version_number}</h1>
            <p>Contract ID: ${id}</p>
            <p>Status: ${invoice.status.toUpperCase()}</p>
          </div>
          <div class="details">
            <p><strong>Created Date:</strong> ${new Date(invoice.created_at).toLocaleDateString()}</p>
            <p><strong>Due Date:</strong> ${new Date(invoice.due_date).toLocaleDateString()}</p>
          </div>
          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div class="total">
            Total Amount: $${invoice.total_amount}
          </div>
          <div class="footer">
            <p>Generated on ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Function to handle view details action
  const handleViewDetails = (invoice) => {
    setSelectedInvoice(invoice);
    setIsViewModalVisible(true);
  };

  // Function to handle edit action
  const handleEdit = (invoice) => {
    setSelectedInvoice(invoice);
    setEditableItems([...invoice.items]);
    editForm.setFieldsValue({
      due_date: invoice.due_date,
      // Add other editable fields as needed
    });
    setIsEditModalVisible(true);
  };

  // Function to handle item changes in edit mode
  const handleItemChange = (index, field, value) => {
    const updatedItems = [...editableItems];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };
    
    // Recalculate total price if quantity or unit price changes
    if (field === 'quantity' || field === 'unit_price') {
      updatedItems[index].total_price = (
        parseFloat(updatedItems[index].quantity) * 
        parseFloat(updatedItems[index].unit_price)
      ).toFixed(2);
    }
    
    setEditableItems(updatedItems);
  };

  // Function to add new item
  const handleAddItem = () => {
    setEditableItems([
      ...editableItems,
      {
        id: Date.now(), // Temporary ID for new items
        description: "",
        quantity: 1,
        unit_price: "0.00",
        total_price: "0.00"
      }
    ]);
  };

  // Function to remove item
  const handleRemoveItem = (index) => {
    const updatedItems = editableItems.filter((_, i) => i !== index);
    setEditableItems(updatedItems);
  };

  // Calculate total amount from items
  const calculateTotalAmount = () => {
    return editableItems.reduce((total, item) => {
      return total + parseFloat(item.total_price || 0);
    }, 0).toFixed(2);
  };

  // Function to handle edit submission
  const handleEditSubmit = async (values) => {
    try {
      const total_amount = calculateTotalAmount();
      const updatedInvoice = {
        ...selectedInvoice,
        due_date: values.due_date,
        total_amount,
        items: editableItems
      };

      console.log("Editing invoice:", selectedInvoice.id, updatedInvoice);
      // Here you would dispatch an update action
      // await dispatch(updateInvoiceAsync({ id: selectedInvoice.id, ...updatedInvoice }));
      message.success("Invoice updated successfully");
      setIsEditModalVisible(false);
      editForm.resetFields();
      setEditableItems([]);
    } catch (error) {
      message.error("Failed to update invoice");
    }
  };

  // Function to handle decision action
  const handleMakeDecision = (invoice) => {
    setSelectedInvoice(invoice);
    setDecision("");
    setIsDecisionModalVisible(true);
  };

  // Function to handle decision submission
  const handleDecisionSubmit = async (values) => {
  try {
    const formData = {
      invoice: selectedInvoice.id,
      is_accepted: decision === "accept",
      notes: decision === "request_update" ? values.update_request : ""
    };

    dispatch(updateInvoiceStatusAsync(formData, handleResponse));
  } catch (error) {
    message.error("Failed to process decision");
  }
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
    dispatch(profileFreelancerAsync(getIdUser()));
  };

  // Function to get status tag color
  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      paid: "green",
      overdue: "red",
      draft: "blue",
      accepted: "green",
      update_requested: "orange",
    };
    return colors[status] || "default";
  };

  // Dropdown menu items with role-based permissions
  const getDropdownMenuItems = (invoice) => {
    const baseItems = [
      {
        key: "1",
        label: "View Details",
        icon: <EyeOutlined />,
        onClick: () => handleViewDetails(invoice),
      },
      {
        key: "3",
        label: "Print Invoice",
        icon: <PrinterOutlined />,
        onClick: () => handlePrint(invoice),
      },
    ];

    // Only freelancers can edit invoices
    if (isFreelancer) {
      baseItems.splice(1, 0, {
        key: "2",
        label: "Edit Invoice",
        icon: <EditOutlined />,
        onClick: () => handleEdit(invoice),
        disabled: invoice.status === "paid" || invoice.status === "accepted",
      });
    }

    return baseItems;
  };

  // Table columns configuration with role-based actions
  const columns = [
    {
      title: "Version",
      dataIndex: "version_number",
      key: "version_number",
      width: 80,
      render: (version) => `v${version}`,
    },
    {
      title: "Created Date",
      dataIndex: "created_at",
      key: "created_at",
      width: 120,
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Due Date",
      dataIndex: "due_date",
      key: "due_date",
      width: 120,
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>
      ),
    },
    {
      title: "Total Amount",
      dataIndex: "total_amount",
      key: "total_amount",
      width: 120,
      render: (amount) => `$${amount}`,
    },
    {
      title: "Items Count",
      dataIndex: "items",
      key: "items_count",
      width: 100,
      render: (items) => items?.length || 0,
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
          {/* Only employers can make decisions */}
          {isEmployer && (
            <Button
              type="primary"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => handleMakeDecision(record)}
              disabled={record.status === "paid" || record.status === "accepted"}
            >
              Decide
            </Button>
          )}
          <Dropdown
            menu={{
              items: getDropdownMenuItems(record),
            }}
            placement="bottomRight"
            trigger={["click"]}
          >
            <Button icon={<MoreOutlined />} size="small" />
          </Dropdown>
        </Space>
      ),
    },
  ];

  // Show error state with retry option
  if (isError && !loading) {
    return (
      <Card>
        <Alert
          message="Error Loading Invoices"
          description="There was an error loading the invoice history. Please try again."
          type="error"
          showIcon
          action={
            <Button
              size="small"
              type="primary"
              icon={<ReloadOutlined />}
              onClick={handleRetry}
            >
              Retry
            </Button>
          }
        />
      </Card>
    );
  }

  // Check if data is empty
  const isEmpty = !invoiceData || invoiceData.length === 0;

  return (
    <>
      <Card 
        title="Invoice History" 
        extra={
          <Tag color={isEmployer ? "blue" : "green"}>
            Role: {userRole}
          </Tag>
        }
      >
        <Spin
          spinning={loading}
          tip="Loading invoices..."
          size="large"
          delay={300}
        >
          {isEmpty && !loading ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No invoices found for this contract"
            />
          ) : (
            <Table
              columns={columns}
              dataSource={invoiceData || []}
              rowKey="id"
              scroll={{ x: 800 }}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} invoices`,
              }}
              loading={false}
            />
          )}
        </Spin>
      </Card>

      {/* View Details Modal - Accessible to both roles */}
      <Modal
        title={`Invoice Details - v${selectedInvoice?.version_number}`}
        open={isViewModalVisible}
        onCancel={() => setIsViewModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalVisible(false)}>
            Close
          </Button>,
          <Button 
            key="print" 
            type="primary" 
            icon={<PrinterOutlined />}
            onClick={() => handlePrint(selectedInvoice)}
          >
            Print
          </Button>,
        ]}
        width={800}
      >
        {selectedInvoice && (
          <>
            <Descriptions bordered column={2} style={{ marginBottom: 20 }}>
              <Descriptions.Item label="Version" span={1}>
                v{selectedInvoice.version_number}
              </Descriptions.Item>
              <Descriptions.Item label="Status" span={1}>
                <Tag color={getStatusColor(selectedInvoice.status)}>
                  {selectedInvoice.status.toUpperCase()}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Created Date" span={1}>
                {new Date(selectedInvoice.created_at).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Due Date" span={1}>
                {new Date(selectedInvoice.due_date).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Total Amount" span={2}>
                <strong>${selectedInvoice.total_amount}</strong>
              </Descriptions.Item>
              <Descriptions.Item label="Contract ID" span={2}>
                {id}
              </Descriptions.Item>
              <Descriptions.Item label="Viewed by" span={2}>
                <Tag color={isEmployer ? "blue" : "green"}>{userRole}</Tag>
              </Descriptions.Item>
            </Descriptions>

            <Divider>Invoice Items</Divider>
            
            <Table 
              dataSource={selectedInvoice.items} 
              rowKey="id"
              pagination={false}
              size="small"
              columns={[
                {
                  title: 'Description',
                  dataIndex: 'description',
                  key: 'description',
                },
                {
                  title: 'Quantity',
                  dataIndex: 'quantity',
                  key: 'quantity',
                  align: 'center',
                  width: 80,
                },
                {
                  title: 'Unit Price',
                  dataIndex: 'unit_price',
                  key: 'unit_price',
                  align: 'right',
                  width: 100,
                  render: (price) => `$${price}`
                },
                {
                  title: 'Total Price',
                  dataIndex: 'total_price',
                  key: 'total_price',
                  align: 'right',
                  width: 100,
                  render: (price) => `$${price}`
                },
              ]}
              summary={() => (
                <Table.Summary>
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0} colSpan={3} align="right">
                      <strong>Grand Total:</strong>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={1} align="right">
                      <strong>${selectedInvoice.total_amount}</strong>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
              )}
            />
          </>
        )}
      </Modal>

      {/* Edit Modal - Only for freelancers */}
      {isFreelancer && (
        <Modal
          title={`Edit Invoice - v${selectedInvoice?.version_number}`}
          open={isEditModalVisible}
          onCancel={() => {
            setIsEditModalVisible(false);
            editForm.resetFields();
            setEditableItems([]);
          }}
          onOk={() => editForm.submit()}
          confirmLoading={false}
          width={700}
        >
          <Form
            form={editForm}
            layout="vertical"
            onFinish={handleEditSubmit}
          >
            <Form.Item
              name="due_date"
              label="Due Date"
              rules={[{ required: true, message: 'Please select due date' }]}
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
              <div key={item.id || index} style={{ 
                border: '1px solid #d9d9d9', 
                borderRadius: 6, 
                padding: 16, 
                marginBottom: 16,
                position: 'relative'
              }}>
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleRemoveItem(index)}
                  style={{ position: 'absolute', right: 8, top: 8 }}
                  size="small"
                />
                
                <Space wrap style={{ width: '100%' }}>
                  <Form.Item label="Description" style={{ flex: 1 }}>
                    <Input
                      value={item.description}
                      onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      placeholder="Item description"
                    />
                  </Form.Item>
                  
                  <Form.Item label="Quantity" style={{ width: 100 }}>
                    <InputNumber
                      value={item.quantity}
                      onChange={(value) => handleItemChange(index, 'quantity', value)}
                      min={1}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                  
                  <Form.Item label="Unit Price" style={{ width: 120 }}>
                    <InputNumber
                      value={item.unit_price}
                      onChange={(value) => handleItemChange(index, 'unit_price', value)}
                      min={0}
                      step={0.01}
                      precision={2}
                      style={{ width: '100%' }}
                      prefix="$"
                    />
                  </Form.Item>
                  
                  <Form.Item label="Total" style={{ width: 120 }}>
                    <Input
                      value={`$${item.total_price}`}
                      disabled
                      style={{ width: '100%', fontWeight: 'bold' }}
                    />
                  </Form.Item>
                </Space>
              </div>
            ))}

            <Divider />
            <div style={{ textAlign: 'right', fontSize: '16px', fontWeight: 'bold' }}>
              Total Amount: ${calculateTotalAmount()}
            </div>
          </Form>
        </Modal>
      )}

      {/* Decision Modal - Only for employers */}
      {isEmployer && (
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
          <Form
            form={form}
            layout="vertical"
            onFinish={handleDecisionSubmit}
          >
            <Form.Item
              name="decision"
              label="Decision"
              //rules={[{ required: true, message: 'Please select a decision' }]}
            >
              <Space direction="vertical" style={{ width: '100%' }}>
                <Button
                  type={decision === "accept" ? "primary" : "default"}
                  icon={<CheckCircleOutlined />}
                  block
                  onClick={() => setDecision("accept")}
                >
                  Accept Invoice
                </Button>
                <Button
                  type={decision === "request_update" ? "primary" : "default"}
                  icon={<ExclamationCircleOutlined />}
                  block
                  onClick={() => setDecision("request_update")}
                >
                  Request Update
                </Button>
              </Space>
            </Form.Item>

            {decision === "request_update" && (
              <Form.Item
                name="update_request"
                label="Update Request Details"
                rules={[{ required: true, message: 'Please provide details for the update request' }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Please specify what needs to be updated in this invoice..."
                />
              </Form.Item>
            )}
          </Form>
        </Modal>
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
    </>
  );
};

export default HistoriqueInvoices;