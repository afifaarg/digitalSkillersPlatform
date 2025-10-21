import React, { useEffect } from "react";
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
} from "antd";
import {
  PrinterOutlined,
  EyeOutlined,
  MoreOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectGetListInvoices } from "../../../store/features/gestionOffres/gestionOffresSlice";
import { getListInvoiceAsync } from "../../../store/features/gestionOffres/gestionOffresThunkAction";

const HistoriqueInvoices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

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
  };

  // Function to handle view details action
  const handleViewDetails = (invoice) => {
    console.log("Viewing details for invoice:", invoice.id);
  };

  // Function to get status tag color
  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      paid: "green",
      overdue: "red",
      draft: "blue",
    };
    return colors[status] || "default";
  };

  // Dropdown menu items
  const getDropdownMenuItems = (invoice) => [
    {
      key: "1",
      label: "View Details",
      icon: <EyeOutlined />,
      onClick: () => handleViewDetails(invoice),
    },
    {
      key: "2",
      label: "Print Invoice",
      icon: <PrinterOutlined />,
      onClick: () => handlePrint(invoice),
    },
  ];

  // Table columns configuration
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
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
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
    <Card title="Invoice History">
      <Spin
        spinning={loading}
        tip="Loading invoices..."
        size="large"
        delay={300} // Delay to prevent flickering for fast loads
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
            loading={false} // Loading handled by Spin wrapper
          />
        )}
      </Spin>
    </Card>
  );
};

export default HistoriqueInvoices;
