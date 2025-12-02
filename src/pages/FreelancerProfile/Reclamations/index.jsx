// pages/Reclamations.jsx
import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  Card,
  Tag,
  Popconfirm,
  message,
  Row,
  Col,
  DatePicker,
  Typography,
  Spin,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addReclamationAsync,
  deleteReclamationAsync,
  getListeReclamationsAsync,
  updateReclamationAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectGetListeReclamations } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import ResultModal from "../../../components/ResultModal";

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const Reclamations = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [filteredStatus, setFilteredStatus] = useState("all");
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
    setIsModalVisible(false);
    dispatch(getListeReclamationsAsync());
  };
  // Selectors
  const {
    data: reclamations,
    loading,
    error,
  } = useSelector(selectGetListeReclamations);

  useEffect(() => {
    dispatch(getListeReclamationsAsync());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
    });
    setIsModalVisible(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteReclamationAsync(id, handleResponse));
  };

  const handleSubmit = (values) => {
    if (editingRecord) {
      dispatch(
        updateReclamationAsync(
          { id: editingRecord.id, ...values },
          handleResponse
        )
      );
    } else {
      dispatch(addReclamationAsync(values, handleResponse));
    }
  };

  const getStatusTag = (status) => {
    const statusMap = {
      nouveau: { color: "blue", text: "New" },
      en_cours: { color: "orange", text: "In Progress" },
      resolu: { color: "green", text: "Resolved" },
      rejete: { color: "red", text: "Rejected" },
    };
    const statusInfo = statusMap[status] || { color: "default", text: status };
    return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>;
  };

  const getPriorityTag = (priority) => {
    const priorityMap = {
      basse: { color: "default", text: "Low" },
      normale: { color: "green", text: "Normal" },
      haute: { color: "orange", text: "High" },
      critique: { color: "red", text: "Critical" },
    };
    const priorityInfo = priorityMap[priority] || {
      color: "default",
      text: priority,
    };
    return <Tag color={priorityInfo.color}>{priorityInfo.text}</Tag>;
  };

  const getCategoryTag = (category) => {
    const categoryMap = {
      remarque: { color: "blue", text: "Remark" },
      conflit: { color: "red", text: "Conflict" },
      technique: { color: "purple", text: "Technical" },
      autre: { color: "gray", text: "Other" },
    };
    const categoryInfo = categoryMap[category] || {
      color: "default",
      text: category,
    };
    return <Tag color={categoryInfo.color}>{categoryInfo.text}</Tag>;
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "titre",
      key: "titre",
      sorter: (a, b) => a.titre.localeCompare(b.titre),
    },
    {
      title: "Name of person Concerned",
      dataIndex: "employeur_concerne",
      key: "employeur_concerne",
    },
    {
      title: "Category",
      dataIndex: "categorie",
      key: "categorie",
      render: (categorie) => getCategoryTag(categorie),
      filters: [
        { text: "Remark", value: "remarque" },
        { text: "Conflict", value: "conflit" },
        { text: "Technical", value: "technique" },
        { text: "Other", value: "autre" },
      ],
      onFilter: (value, record) => record.categorie === value,
    },
    {
      title: "Status",
      dataIndex: "statut",
      key: "statut",
      render: (statut) => getStatusTag(statut),
      filters: [
        { text: "New", value: "nouveau" },
        { text: "In Progress", value: "en_cours" },
        { text: "Resolved", value: "resolu" },
        { text: "Rejected", value: "rejete" },
      ],
      onFilter: (value, record) => record.statut === value,
    },
    {
      title: "Priority",
      dataIndex: "priorite",
      key: "priorite",
      render: (priorite) => getPriorityTag(priorite),
      filters: [
        { text: "Low", value: "basse" },
        { text: "Normal", value: "normale" },
        { text: "High", value: "haute" },
        { text: "Critical", value: "critique" },
      ],
      onFilter: (value, record) => record.priorite === value,
    },
    {
      title: "Offer Number",
      dataIndex: "numero_offre",
      key: "numero_offre",
    },
    {
      title: "Contract Number",
      dataIndex: "numero_contrat",
      key: "numero_contrat",
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Are you sure you want to delete this complaint?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
            icon={<ExclamationCircleOutlined style={{ color: "red" }} />}
          >
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (loading && !reclamations?.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <Title level={4} type="danger">
          Error loading complaints: {error}
        </Title>
      </Card>
    );
  }

  return (
    <div>
      <Card>
        <Row justify="space-between" align="middle" className="mb-4">
          <Col>
            <Title level={2}>Complaints Management</Title>
          </Col>
          <Col>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              Add Complaint
            </Button>
          </Col>
        </Row>

        <Space className="mb-4">
          <Input
            placeholder="Search complaints..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            placeholder="Filter by status"
            style={{ width: 200 }}
            value={filteredStatus}
            onChange={setFilteredStatus}
          >
            <Option value="all">All Status</Option>
            <Option value="nouveau">New</Option>
            <Option value="en_cours">In Progress</Option>
            <Option value="resolu">Resolved</Option>
            <Option value="rejete">Rejected</Option>
          </Select>
        </Space>

        <Table
          columns={columns}
          dataSource={reclamations?.filter((item) => {
            const matchesSearch =
              item.titre.toLowerCase().includes(searchText.toLowerCase()) ||
              item.employeur_concerne
                ?.toLowerCase()
                .includes(searchText.toLowerCase()) ||
              item.description.toLowerCase().includes(searchText.toLowerCase());

            const matchesStatus =
              filteredStatus === "all" || item.statut === filteredStatus;

            return matchesSearch && matchesStatus;
          })}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: true }}
        />
      </Card>

      {isModalVisible && (
        <Modal
          title={editingRecord ? "Edit Complaint" : "Add New Complaint"}
          open={isModalVisible}
          onCancel={() => setIsModalVisible(false)}
          onOk={() => form.submit()}
          width={800}
        >
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="titre"
                  label="Title"
                  rules={[{ required: true, message: "Please enter a title" }]}
                >
                  <Input placeholder="Enter complaint title" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="employeur_concerne"
                  label="Name of person Concerned"
                >
                  <Input placeholder="Enter Name of person Concerned (optional)" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="numero_offre" label="Offer Number">
                  <Input placeholder="Enter offer number (optional)" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="numero_contrat" label="Contract Number">
                  <Input placeholder="Enter contract number (optional)" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="description"
              label="Description"
              rules={[
                { required: true, message: "Please enter a description" },
              ]}
            >
              <TextArea rows={4} placeholder="Enter detailed description" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="categorie"
                  label="Category"
                  rules={[
                    { required: true, message: "Please select a category" },
                  ]}
                >
                  <Select placeholder="Select category">
                    <Option value="remarque">Remark</Option>
                    <Option value="conflit">Conflict</Option>
                    <Option value="technique">Technical</Option>
                    <Option value="autre">Other</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col span={8}>
                <Form.Item
                  name="priorite"
                  label="Priority"
                  rules={[
                    { required: true, message: "Please select priority" },
                  ]}
                >
                  <Select placeholder="Select priority">
                    <Option value="basse">Low</Option>
                    <Option value="normale">Normal</Option>
                    <Option value="haute">High</Option>
                    <Option value="critique">Critical</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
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
    </div>
  );
};

export default Reclamations;
