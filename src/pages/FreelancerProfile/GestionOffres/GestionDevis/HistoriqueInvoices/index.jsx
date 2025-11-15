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
  Tooltip,
  Popover,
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
  InfoCircleOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import EmployerDecision from "./Modals/EmployerDecision";
import InvoiceEdditing from "./Modals/InvoiceEdditing";
import InvoiceDetails from "./Modals/InvoiceDetails";
import { selectGetListInvoices } from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import { getListInvoiceAsync } from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";

import ResultModal from "../../../../../components/ResultModal";
import useToken from "../../../../../customHooks/useToken";

const HistoriqueInvoices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [editForm] = Form.useForm();
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDecisionModalVisible, setIsDecisionModalVisible] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [editableItems, setEditableItems] = useState([]);

  // Get user role from localStorage
  const { getUserRole } = useToken();
  const userRole = getUserRole();
  const isEmployer = userRole.toLowerCase() === "employer";
  const isFreelancer = userRole.toLowerCase() === "freelancer";
  const [retryCallback, setRetryCallback] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [employerDecision, setEmployerDecision] = useState(null);
  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const {
    data: invoiceData,
    isError,
    loading,
    success,
  } = useSelector(selectGetListInvoices);

  useEffect(() => {
    dispatch(getListInvoiceAsync(id));
  }, [dispatch, id, retryCallback]);

  const handleViewDetails = (invoice) => {
    setSelectedInvoice(invoice);
    setIsViewModalVisible(true);
  };

  const handleEdit = (invoice) => {
    setSelectedInvoice(invoice);
    setEditableItems([...invoice.items]);
    editForm.setFieldsValue({
      due_date: invoice.due_date,
      // Add other editable fields as needed
    });
  };

  const handleMakeDecision = (invoice) => {
    setSelectedInvoice(invoice);
    setIsDecisionModalVisible(true);
  };
  const columns = [
    {
      title: "Version",
      dataIndex: "version_number",
      key: "version_number",
      render: (version) => `v${version}`,
    },
    {
      title: "Created Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Due Date",
      dataIndex: "due_date",
      key: "due_date",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Employer Decision",
      key: "employer_decision",
      width: 180,
      render: (_, record) => {
        const decisions = record.decisions || [];

        if (!decisions.length) {
          return <Tag color="default">Waiting for Employer</Tag>;
        }

        const lastDecision = decisions[decisions.length - 1];

        return lastDecision.is_accepted ? (
          <Tag color="green">Accepted</Tag>
        ) : (
          <Popover
            trigger={"hover"}
            content={<div style={{ maxWidth: 250 }}>{lastDecision.notes}</div>}
            title="Employer Notes"
          >
            <Tag color="orange" className="cursor-pointer">
              Update Requested
            </Tag>
          </Popover>
        );
      },
    },
    {
      title: "Freelancer Response",
      key: "freelancer_response",
      width: 220,
      render: (_, record) => {
        const decisions = record.decisions || [];
        if (decisions.length === 0)
          return <Tag color="default">No Decision Yet</Tag>;

        const lastDecision = decisions[decisions.length - 1];
        const response = lastDecision.freelancer_response;

        if (lastDecision.is_accepted)
          return <Tag color="green">Employer Accepted</Tag>;

        // Employer requested update
        if (response === "pending") {
          return (
            <Space>
              <Tag color="orange">Pending Freelancer</Tag>
              {isFreelancer && (
                <Button
                  icon={<InfoCircleOutlined />}
                  size="small"
                  onClick={() => {
                    handleEdit(record);
                    setEmployerDecision(lastDecision);
                    setIsEditModalVisible(true);
                  }}
                />
              )}
            </Space>
          );
        }

        if (response === "accepted")
          return <Tag color="green">Freelancer Accepted Update</Tag>;

        if (response === "refused") {
          return <Tag color="red">Freelancer Refused Update</Tag>;
        }

        return <Tag color="default">Unknown</Tag>;
      },
    },
    {
      title: "Total Amount",
      dataIndex: "total_amount",
      key: "total_amount",
      render: (amount) => `$${amount}`,
    },
    {
      title: "Items Count",
      dataIndex: "items",
      key: "items_count",
      render: (items) => items?.length || 0,
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right",
      render: (_, record) => {
        const decisions = record.decisions || [];
        const lastDecision = decisions[decisions.length - 1];
        const freelancerResponse = lastDecision?.freelancer_response;

        return (
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                type="primary"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => handleViewDetails(record)}
                disabled={
                  record.status === "paid" || record.status === "accepted"
                }
              />
            </Tooltip>

            {/* Employer can make new decisions only if freelancer refused */}
            {isEmployer && (
              <Tooltip title="Make Decision">
                <Button
                  type="primary"
                  size="small"
                  icon={<CheckCircleOutlined />}
                  onClick={() => handleMakeDecision(record)}
                  disabled={
                    record.status === "paid" ||
                    record.status === "accepted" ||
                    (freelancerResponse !== "refused" && decisions.length > 0)
                  }
                />
              </Tooltip>
            )}
          </Space>
        );
      },
    },
  ];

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
              onClick={() => setRetryCallback(!retryCallback)}
            >
              Retry
            </Button>
          }
        />
      </Card>
    );
  }

  const isEmpty = !invoiceData || invoiceData.length === 0;

  return (
    <>
      <Card
        title="Invoice History"
        extra={
          <Tag color={isEmployer ? "blue" : "green"}>Role: {userRole}</Tag>
        }
      >
        <Alert
          message="Only 3 Attempts available"
          description="You can only have 3versions of invoices if the third one is not accepted! the contract will be automatically cancelled"
          type="error"
        />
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
      {isViewModalVisible && (
        <InvoiceDetails
          selectedInvoice={selectedInvoice}
          isViewModalVisible={isViewModalVisible}
          setIsViewModalVisible={setIsViewModalVisible}
        />
      )}

      {/* Edit Modal - Only for freelancers */}
      {isFreelancer && isEditModalVisible && (
        <InvoiceEdditing
          selectedInvoice={selectedInvoice}
          editableItems={editableItems}
          employerDecision={employerDecision}
          setEditableItems={setEditableItems}
          isEditModalVisible={isEditModalVisible}
          setIsEditModalVisible={setIsEditModalVisible}
        />
      )}

      {/* Decision Modal - Only for employers */}
      {isEmployer && isDecisionModalVisible && (
        <EmployerDecision
          selectedInvoice={selectedInvoice}
          isDecisionModalVisible={isDecisionModalVisible}
          setIsDecisionModalVisible={setIsDecisionModalVisible}
        />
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
