import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  message,
  Popconfirm,
  Spin,
  Empty,
  Alert,
  Badge,
  Tooltip,
  Divider,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectGetOffersList } from "../../../../store/features/gestionOffres/gestionOffresSlice";
import { getOffersListAsync } from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { deleteOfferAsync } from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ResultModal from "../../../../components/ResultModal";

const OfferList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const {
    loading,
    data: offersList,
    isError,
    error,
  } = useSelector(selectGetOffersList);

  // Local state for delete operation
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch(getOffersListAsync());
  }, [dispatch]);

  const handleEdit = (id) => {
    navigate(`/employer/offers/${id}`);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    dispatch(deleteOfferAsync(id, handleResponse));
  };

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      console.log("the error is :", error);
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
    dispatch(getOffersListAsync());
  };

  const handleRetry = () => {
    dispatch(getOffersListAsync());
  };

  // Format date function
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format budget function
  const formatBudget = (record) => {
    if (record.hourly_rate) {
      return `$${record.budget_min}/hr - $${record.budget_max}/hr`;
    }
    return `$${record.budget_min} - $${record.budget_max}`;
  };

  // Check if offer can be deleted (only draft status)
  const canDeleteOffer = (status) => {
    return status === "draft";
  };

  const columns = [
    {
      title: "Job Title",
      dataIndex: "title",
      key: "title",
      width: 200,
      render: (text, record) => (
        <div className="space-y-1">
          <div className="flex items-start gap-2">
            <div>
              <div className="font-semibold text-gray-900">{text}</div>
              <div className="text-sm text-gray-500">{record.job_category}</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Work Type",
      key: "work_type",
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <Tag color="blue">{record.project_type}</Tag>
          <div className="text-xs text-gray-600">
            {record.work_preference?.join(", ")}
          </div>
        </div>
      ),
    },
    {
      title: "Budget",
      key: "budget",
      width: 150,
      render: (_, record) => (
        <div className="font-medium text-green-600">{formatBudget(record)}</div>
      ),
    },
    {
      title: "Status",
      key: "status",
      width: 120,
      render: (_, record) => (
        <div className="space-y-2">
          <Tag
            color={
              record.status === "published"
                ? "green"
                : record.status === "draft"
                ? "orange"
                : "blue"
            }
          >
            {record.status?.charAt(0).toUpperCase() + record.status?.slice(1)}
          </Tag>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            {record.is_active ? (
              <EyeOutlined className="text-green-500" />
            ) : (
              <EyeInvisibleOutlined className="text-orange-500" />
            )}
            <span>{record.is_active ? "Active" : "Inactive"}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Created",
      dataIndex: "created_at",
      key: "created_at",
      width: 100,
      render: (date) => formatDate(date),
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button
            icon={<EyeOutlined />}
            onClick={() => handleEdit(record.id)}
            size="small"
          >
            View
          </Button>

          {canDeleteOffer(record.status) && (
            <Popconfirm
              title="Delete this offer?"
              description="This action cannot be undone."
              onConfirm={() => handleDelete(record.id)}
              okText="Yes, Delete"
              cancelText="Cancel"
              okType="danger"
            >
              <Button
                danger
                icon={<DeleteOutlined />}
                loading={deletingId === record.id}
                size="small"
              >
                Delete
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow flex justify-center items-center min-h-96">
        <Spin size="large" tip="Loading offers...">
          <div className="content" />
        </Spin>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <Alert
          message="Error Loading Offers"
          description={error || "Failed to load job offers. Please try again."}
          type="error"
          showIcon
          action={
            <Button
              size="small"
              type="primary"
              onClick={handleRetry}
              icon={<ReloadOutlined />}
            >
              Retry
            </Button>
          }
          className="mb-4"
        />
      </div>
    );
  }

  return (
    <>
      <div className="">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your Job Offers
            </h2>
            <p className="text-gray-500 mt-1">
              {offersList?.offers?.length || 0}{" "}
              {(offersList?.offers?.length || 0) === 1 ? "offer" : "offers"}{" "}
              total
            </p>
          </div>
          {offersList && (
            <Tooltip
              title={
                offersList.canPostOffer
                  ? "Create a new job offer"
                  : "You have reached your offer posting limit"
              }
            >
              <Button
                type="primary"
                disabled={!offersList?.canPostOffer}
                onClick={() => navigate("/employer/offers/create")}
              >
                Create New Offer
              </Button>
            </Tooltip>
          )}
        </div>
        <Divider />
        {!offersList?.offers || offersList?.offers?.length === 0 ? (
          <div className="p-6 bg-white rounded-lg shadow">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-gray-500">No job offers found</span>
              }
            ></Empty>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={offersList?.offers}
            rowKey="id"
            pagination={{
              pageSize: 5,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} offers`,
            }}
            scroll={{ x: 800 }}
            className="custom-table"
          />
        )}
      </div>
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

export default OfferList;
