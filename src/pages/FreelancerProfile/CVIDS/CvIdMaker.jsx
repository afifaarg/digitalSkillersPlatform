import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Form,
  Input,
  Button,
  Upload,
  Space,
  Divider,
  Row,
  Col,
  Tag,
  message,
  Typography,
  Layout,
  Avatar,
  Spin,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  CopyOutlined,
  DownloadOutlined,
  ReloadOutlined,
  ArrowLeftOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import html2pdf from "html2pdf.js";
import {
  createCvAsync,
  updateCvAsync,
  getCvByIdAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const { Title, Text } = Typography;
const { TextArea } = Input;

const CvIdMaker = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const cvAreaRef = useRef(null);
  const [skillInput, setSkillInput] = useState("");
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Get CV data from Redux store
  const { currentCv, loading: cvLoading } = useSelector(
    (state) => state.gestionUtilisateurs
  );

  // Initial data structure
  const [data, setData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
    photo: null,
    experience: [
      {
        role: "",
        company: "",
        start_date: "",
        end_date: "",
        description: "",
      },
    ],
    education: [
      {
        degree: "",
        institution: "",
        start_year: "",
        end_year: "",
      },
    ],
    skills: [],
    languages: "",
    certifications: "",
  });

  // Fetch CV data if in edit mode
  useEffect(() => {
    if (id) {
      setIsEditing(true);
      fetchCvData();
    } else {
      // Set default data for new CV
      setData((prev) => ({
        ...prev,
        name: "Jane Doe",
        title: "Frontend Developer",
        email: "jane@example.com",
        phone: "+213 5x xx xx xx",
        location: "Algiers, Algeria",
        summary:
          "Practical frontend developer with X years building responsive web apps. Experienced with JavaScript, React, and modern CSS.",
        skills: ["HTML", "CSS", "JavaScript"],
      }));
    }
  }, [id]);

  const fetchCvData = async () => {
    setLoading(true);
    try {
      await dispatch(getListCvAsync(id));
    } catch (error) {
      message.error("Error loading CV");
      console.error("Error fetching CV:", error);
    } finally {
      setLoading(false);
    }
  };

  // Update local state when CV data is fetched
  useEffect(() => {
    if (currentCv && isEditing) {
      const formattedData = {
        name: currentCv.name || "",
        title: currentCv.title || "",
        email: currentCv.email || "",
        phone: currentCv.phone || "",
        location: currentCv.location || "",
        website: currentCv.website || "",
        summary: currentCv.summary || "",
        photo: currentCv.photo || null,
        experience:
          currentCv.experience?.length > 0
            ? currentCv.experience.map((exp) => ({
                role: exp.role || "",
                company: exp.company || "",
                start_date: exp.start_date || "",
                end_date: exp.end_date || "",
                description: exp.description || "",
              }))
            : [
                {
                  role: "",
                  company: "",
                  start_date: "",
                  end_date: "",
                  description: "",
                },
              ],
        education:
          currentCv.education?.length > 0
            ? currentCv.education.map((edu) => ({
                degree: edu.degree || "",
                institution: edu.institution || "",
                start_year: edu.start_year || "",
                end_year: edu.end_year || "",
              }))
            : [
                {
                  degree: "",
                  institution: "",
                  start_year: "",
                  end_year: "",
                },
              ],
        skills: currentCv.skills || [],
        languages: currentCv.languages || "",
        certifications: currentCv.certifications || "",
      };

      setData(formattedData);

      // Reset form with new data
      form.setFieldsValue({
        name: formattedData.name,
        title: formattedData.title,
        email: formattedData.email,
        phone: formattedData.phone,
        location: formattedData.location,
        website: formattedData.website,
        summary: formattedData.summary,
        languages: formattedData.languages,
        certifications: formattedData.certifications,
      });
    }
  }, [currentCv, isEditing, form]);

  const handlePhotoUpload = (info) => {
    if (info.file.status === "done") {
      const reader = new FileReader();
      reader.onload = (e) => {
        setData((prev) => ({ ...prev, photo: e.target.result }));
      };
      reader.readAsDataURL(info.file.originFileObj);
    }
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (skill && !data.skills.includes(skill)) {
      setData((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }));
      setSkillInput("");
    }
  };

  const removeSkill = (index) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const addExperience = (index) => {
    const newExperience = {
      role: "",
      company: "",
      start_date: "",
      end_date: "",
      description: "",
    };
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience.slice(0, index),
        newExperience,
        ...prev.experience.slice(index),
      ],
    }));
  };

  const duplicateExperience = (index) => {
    const experienceToDuplicate = { ...data.experience[index] };
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience.slice(0, index + 1),
        experienceToDuplicate,
        ...prev.experience.slice(index + 1),
      ],
    }));
  };

  const removeExperience = (index) => {
    if (data.experience.length > 1) {
      setData((prev) => ({
        ...prev,
        experience: prev.experience.filter((_, i) => i !== index),
      }));
    } else {
      message.warning("At least one experience entry is required");
    }
  };

  const addEducation = (index) => {
    const newEducation = {
      degree: "",
      institution: "",
      start_year: "",
      end_year: "",
    };
    setData((prev) => ({
      ...prev,
      education: [
        ...prev.education.slice(0, index),
        newEducation,
        ...prev.education.slice(index),
      ],
    }));
  };

  const removeEducation = (index) => {
    if (data.education.length > 1) {
      setData((prev) => ({
        ...prev,
        education: prev.education.filter((_, i) => i !== index),
      }));
    } else {
      message.warning("At least one education entry is required");
    }
  };

  const handleSave = async () => {
    try {
      if (isEditing) {
        // Update existing CV
        await dispatch(updateCvAsync({ id, ...data })).unwrap();
        message.success("CV updated successfully");
      } else {
        // Create new CV
        await dispatch(createCvAsync(data)).unwrap();
        message.success("CV created successfully");
      }
      return true;
    } catch (error) {
      message.error("Error saving CV");
      console.error("Save error:", error);
      return false;
    }
  };

  const handleReset = () => {
    if (isEditing && currentCv) {
      // Reset to original CV data
      const formattedData = {
        name: currentCv.name || "",
        title: currentCv.title || "",
        email: currentCv.email || "",
        phone: currentCv.phone || "",
        location: currentCv.location || "",
        website: currentCv.website || "",
        summary: currentCv.summary || "",
        photo: currentCv.photo || null,
        experience:
          currentCv.experience?.length > 0
            ? currentCv.experience.map((exp) => ({
                role: exp.role || "",
                company: exp.company || "",
                start_date: exp.start_date || "",
                end_date: exp.end_date || "",
                description: exp.description || "",
              }))
            : [
                {
                  role: "",
                  company: "",
                  start_date: "",
                  end_date: "",
                  description: "",
                },
              ],
        education:
          currentCv.education?.length > 0
            ? currentCv.education.map((edu) => ({
                degree: edu.degree || "",
                institution: edu.institution || "",
                start_year: edu.start_year || "",
                end_year: edu.end_year || "",
              }))
            : [
                {
                  degree: "",
                  institution: "",
                  start_year: "",
                  end_year: "",
                },
              ],
        skills: currentCv.skills || [],
        languages: currentCv.languages || "",
        certifications: currentCv.certifications || "",
      };

      setData(formattedData);
      form.setFieldsValue({
        name: formattedData.name,
        title: formattedData.title,
        email: formattedData.email,
        phone: formattedData.phone,
        location: formattedData.location,
        website: formattedData.website,
        summary: formattedData.summary,
        languages: formattedData.languages,
        certifications: formattedData.certifications,
      });
    } else {
      // Reset to empty form
      form.resetFields();
      setData({
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        website: "",
        summary: "",
        photo: null,
        experience: [
          {
            role: "",
            company: "",
            start_date: "",
            end_date: "",
            description: "",
          },
        ],
        education: [
          {
            degree: "",
            institution: "",
            start_year: "",
            end_year: "",
          },
        ],
        skills: [],
        languages: "",
        certifications: "",
      });
    }
    message.info("Form has been reset");
  };

  const downloadPDF = async () => {
    const saved = await handleSave();
    if (!saved) return;

    const element = cvAreaRef.current;
    const opt = {
      margin: 0.4,
      filename: `${data.name || "cv"}.pdf`.replace(/\s+/g, "_").toLowerCase(),
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, logging: false, useCORS: true },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    element.style.width = "8.27in";
    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        element.style.width = "";
      });
  };

  const uploadProps = {
    name: "photo",
    listType: "picture",
    showUploadList: false,
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("You can only upload image files!");
      }
      return isImage;
    },
    customRequest: ({ file, onSuccess }) => {
      setTimeout(() => {
        onSuccess("ok");
      }, 0);
    },
  };

  if (loading) {
    return (
      <Layout
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #f0f4ff 0%, #e6f7ff 100%)",
        }}
      >
        <Spin size="large" />
      </Layout>
    );
  }

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f4ff 0%, #e6f7ff 100%)",
      }}
    >
      <Layout.Content style={{ padding: "24px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {/* Header */}
          <Card style={{ marginBottom: 24 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate(-1)}
                >
                  Back
                </Button>
                <div>
                  <Title level={2} style={{ margin: "8px 0" }}>
                    SKILL ID -{" "}
                    {isEditing ? "Edit CV" : "Your Professional CV Maker"}
                  </Title>
                  <Text type="secondary">
                    {isEditing ? "Edit your" : "Create an"} ATS-friendly,
                    beautifully designed resume with SKILL ID{" "}
                    <a href="https://thedigitalskillers.com">
                      By DigitalSKillers
                    </a>
                  </Text>
                </div>
              </div>

              <Space>
                <Button icon={<ReloadOutlined />} onClick={handleReset}>
                  Reset
                </Button>
                <Button
                  type="primary"
                  icon={<DownloadOutlined />}
                  onClick={downloadPDF}
                  loading={cvLoading}
                >
                  Download PDF
                </Button>
              </Space>
            </div>
          </Card>

          <Row gutter={24}>
            {/* Form Section */}
            <Col xs={24} lg={12}>
              <Form
                form={form}
                layout="vertical"
                onValuesChange={(changedValues, allValues) => {
                  setData((prev) => ({ ...prev, ...changedValues }));
                }}
                initialValues={data}
              >
                {/* Personal Information */}
                <Card title="Personal Information" style={{ marginBottom: 24 }}>
                  <Row gutter={16}>
                    <Col span={24}>
                      <Form.Item label="Full name" name="name">
                        <Input placeholder="Jane Doe" />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item label="Job title / Headline" name="title">
                        <Input placeholder="Frontend Developer" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item label="Email" name="email">
                        <Input placeholder="you@domain.com" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item label="Phone" name="phone">
                        <Input placeholder="+213 5x xx xx xx" />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label="Location (city, country)"
                        name="location"
                      >
                        <Input placeholder="Algiers, Algeria" />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item label="LinkedIn / Portfolio" name="website">
                        <Input placeholder="https://..." />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label="Professional summary (2-4 lines)"
                        name="summary"
                      >
                        <TextArea
                          rows={4}
                          placeholder="Short summary for ATS and recruiters."
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item label="Photo">
                        <Space>
                          <Upload {...uploadProps} onChange={handlePhotoUpload}>
                            <Button icon={<PlusOutlined />}>
                              Upload Photo
                            </Button>
                          </Upload>
                          {data.photo && (
                            <Button
                              danger
                              icon={<DeleteOutlined />}
                              onClick={() =>
                                setData((prev) => ({ ...prev, photo: null }))
                              }
                            >
                              Remove
                            </Button>
                          )}
                        </Space>
                      </Form.Item>
                    </Col>
                  </Row>
                </Card>

                {/* Work Experience */}
                <Card title="Work Experience" style={{ marginBottom: 24 }}>
                  {data.experience.map((exp, index) => (
                    <Card
                      key={index}
                      type="inner"
                      style={{ marginBottom: 16 }}
                      title={`Experience ${index + 1}`}
                      extra={
                        <Space>
                          <Button
                            size="small"
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => addExperience(index + 1)}
                          />
                          <Button
                            size="small"
                            icon={<CopyOutlined />}
                            onClick={() => duplicateExperience(index)}
                          />
                          <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => removeExperience(index)}
                          />
                        </Space>
                      }
                    >
                      <Row gutter={16}>
                        <Col span={24}>
                          <Form.Item label="Role/Title">
                            <Input
                              value={exp.role}
                              onChange={(e) => {
                                const newExp = [...data.experience];
                                newExp[index].role = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  experience: newExp,
                                }));
                              }}
                              placeholder="Frontend Developer"
                            />
                          </Form.Item>
                        </Col>
                        <Col span={24}>
                          <Form.Item label="Company">
                            <Input
                              value={exp.company}
                              onChange={(e) => {
                                const newExp = [...data.experience];
                                newExp[index].company = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  experience: newExp,
                                }));
                              }}
                              placeholder="Company Name"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                          <Form.Item label="Start Date">
                            <Input
                              type="date"
                              value={exp.start_date}
                              onChange={(e) => {
                                const newExp = [...data.experience];
                                newExp[index].start_date = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  experience: newExp,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                          <Form.Item label="End Date">
                            <Input
                              type="date"
                              value={exp.end_date}
                              onChange={(e) => {
                                const newExp = [...data.experience];
                                newExp[index].end_date = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  experience: newExp,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={24}>
                          <Form.Item label="Description">
                            <TextArea
                              rows={3}
                              value={exp.description}
                              onChange={(e) => {
                                const newExp = [...data.experience];
                                newExp[index].description = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  experience: newExp,
                                }));
                              }}
                              placeholder="Describe your accomplishments, use bullet-style sentences."
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    block
                    icon={<PlusOutlined />}
                    onClick={() => addExperience(data.experience.length)}
                  >
                    Add Experience
                  </Button>
                </Card>

                {/* Education */}
                <Card title="Education" style={{ marginBottom: 24 }}>
                  {data.education.map((edu, index) => (
                    <Card
                      key={index}
                      type="inner"
                      style={{ marginBottom: 16 }}
                      title={`Education ${index + 1}`}
                      extra={
                        <Space>
                          <Button
                            size="small"
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => addEducation(index + 1)}
                          />
                          <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => removeEducation(index)}
                          />
                        </Space>
                      }
                    >
                      <Row gutter={16}>
                        <Col span={24}>
                          <Form.Item label="Degree">
                            <Input
                              value={edu.degree}
                              onChange={(e) => {
                                const newEdu = [...data.education];
                                newEdu[index].degree = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  education: newEdu,
                                }));
                              }}
                              placeholder="BSc in Computer Science"
                            />
                          </Form.Item>
                        </Col>
                        <Col span={24}>
                          <Form.Item label="Institution">
                            <Input
                              value={edu.institution}
                              onChange={(e) => {
                                const newEdu = [...data.education];
                                newEdu[index].institution = e.target.value;
                                setData((prev) => ({
                                  ...prev,
                                  education: newEdu,
                                }));
                              }}
                              placeholder="University Name"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                          <Form.Item label="Start Year">
                            <Input
                              type="number"
                              value={edu.start_year}
                              onChange={(e) => {
                                const newEdu = [...data.education];
                                newEdu[index].start_year =
                                  parseInt(e.target.value) || "";
                                setData((prev) => ({
                                  ...prev,
                                  education: newEdu,
                                }));
                              }}
                              placeholder="2016"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                          <Form.Item label="End Year">
                            <Input
                              type="number"
                              value={edu.end_year}
                              onChange={(e) => {
                                const newEdu = [...data.education];
                                newEdu[index].end_year =
                                  parseInt(e.target.value) || "";
                                setData((prev) => ({
                                  ...prev,
                                  education: newEdu,
                                }));
                              }}
                              placeholder="2019"
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    block
                    icon={<PlusOutlined />}
                    onClick={() => addEducation(data.education.length)}
                  >
                    Add Education
                  </Button>
                </Card>

                {/* Skills & Languages */}
                <Card title="Skills & Languages" style={{ marginBottom: 24 }}>
                  <Row gutter={16}>
                    <Col span={24}>
                      <Form.Item label="Skills">
                        <Space.Compact
                          style={{ width: "100%", marginBottom: 16 }}
                        >
                          <Input
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onPressEnter={addSkill}
                            placeholder="JavaScript"
                          />
                          <Button type="primary" onClick={addSkill}>
                            Add Skill
                          </Button>
                        </Space.Compact>
                        <div>
                          {data.skills.map((skill, index) => (
                            <Tag
                              key={index}
                              closable
                              onClose={() => removeSkill(index)}
                              style={{ marginBottom: 8 }}
                            >
                              {skill}
                            </Tag>
                          ))}
                        </div>
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label="Languages (comma separated)"
                        name="languages"
                      >
                        <Input placeholder="Arabic, English, French" />
                      </Form.Item>
                    </Col>
                  </Row>
                </Card>

                {/* Certifications */}
                <Card title="Certifications & Awards">
                  <Form.Item name="certifications">
                    <TextArea
                      rows={3}
                      placeholder="List certifications / awards"
                    />
                  </Form.Item>
                </Card>
              </Form>
            </Col>

            {/* Preview Section */}
            <Col xs={24} lg={12}>
              <div
                ref={cvAreaRef}
                style={{
                  background: "white",
                  padding: 32,
                  borderRadius: 12,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              >
                {/* Header Section */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 24,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <Title
                      level={1}
                      style={{ margin: "0 0 8px 0", color: "#1f2937" }}
                    >
                      {data.name || "Your Name"}
                    </Title>
                    <Text
                      style={{
                        fontSize: 18,
                        color: "#3b82f6",
                        fontWeight: 500,
                        display: "block",
                        marginBottom: 16,
                      }}
                    >
                      {data.title || "Professional Title"}
                    </Text>
                    <Space size={[16, 8]} wrap>
                      {data.email && (
                        <Space>
                          <MailOutlined style={{ color: "#6b7280" }} />
                          <Text>{data.email}</Text>
                        </Space>
                      )}
                      {data.phone && (
                        <Space>
                          <PhoneOutlined style={{ color: "#6b7280" }} />
                          <Text>{data.phone}</Text>
                        </Space>
                      )}
                      {data.location && (
                        <Space>
                          <EnvironmentOutlined style={{ color: "#6b7280" }} />
                          <Text>{data.location}</Text>
                        </Space>
                      )}
                      {data.website && (
                        <Space>
                          <GlobalOutlined style={{ color: "#6b7280" }} />
                          <Text>{data.website}</Text>
                        </Space>
                      )}
                    </Space>
                  </div>
                  <Avatar
                    size={100}
                    src={data.photo}
                    style={{
                      backgroundColor: "#e2e8f0",
                      border: "4px solid white",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    {!data.photo && "Photo"}
                  </Avatar>
                </div>

                {/* Professional Summary */}
                <div style={{ marginBottom: 24 }}>
                  <Divider
                    orientation="left"
                    style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                  >
                    <Text strong style={{ fontSize: 16 }}>
                      Professional Summary
                    </Text>
                  </Divider>
                  <Text style={{ color: "#374151", lineHeight: 1.6 }}>
                    {data.summary ||
                      "Experienced professional with a proven track record of success..."}
                  </Text>
                </div>

                {/* Work Experience */}
                <div style={{ marginBottom: 24 }}>
                  <Divider
                    orientation="left"
                    style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                  >
                    <Text strong style={{ fontSize: 16 }}>
                      Work Experience
                    </Text>
                  </Divider>
                  {data.experience.map((exp, index) => (
                    <div
                      key={index}
                      style={{
                        borderLeft: "3px solid #3b82f6",
                        paddingLeft: 16,
                        marginBottom: 20,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: 8,
                        }}
                      >
                        <div>
                          <Text
                            strong
                            style={{ fontSize: 16, display: "block" }}
                          >
                            {exp.role || "Job Title"}
                          </Text>
                          <Text style={{ color: "#3b82f6", fontWeight: 500 }}>
                            {exp.company || "Company Name"}
                          </Text>
                        </div>
                        <Text
                          style={{
                            background: "#f3f4f6",
                            padding: "4px 8px",
                            borderRadius: 4,
                            color: "#6b7280",
                          }}
                        >
                          {exp.start_date && exp.end_date
                            ? `${exp.start_date} - ${exp.end_date}`
                            : "Dates"}
                        </Text>
                      </div>
                      <Text
                        style={{
                          color: "#374151",
                          whiteSpace: "pre-line",
                          fontSize: 14,
                          lineHeight: 1.6,
                        }}
                      >
                        {exp.description ||
                          "Description of responsibilities and achievements..."}
                      </Text>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div style={{ marginBottom: 24 }}>
                  <Divider
                    orientation="left"
                    style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                  >
                    <Text strong style={{ fontSize: 16 }}>
                      Education
                    </Text>
                  </Divider>
                  {data.education.map((edu, index) => (
                    <div
                      key={index}
                      style={{
                        borderLeft: "3px solid #3b82f6",
                        paddingLeft: 16,
                        marginBottom: 16,
                      }}
                    >
                      <Text strong style={{ display: "block" }}>
                        {edu.degree || "Degree"}
                      </Text>
                      <Text style={{ color: "#374151" }}>
                        {edu.institution || "Institution Name"}
                      </Text>
                      <Text
                        style={{
                          display: "block",
                          fontSize: 14,
                          color: "#6b7280",
                        }}
                      >
                        {edu.start_year && edu.end_year
                          ? `${edu.start_year} - ${edu.end_year}`
                          : "Graduation Date"}
                      </Text>
                    </div>
                  ))}
                </div>

                {/* Skills & Languages */}
                <Row gutter={24} style={{ marginBottom: 24 }}>
                  <Col span={12}>
                    <Divider
                      orientation="left"
                      style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                    >
                      <Text strong style={{ fontSize: 16 }}>
                        Skills
                      </Text>
                    </Divider>
                    <div>
                      {data.skills.map((skill, index) => (
                        <Tag
                          key={index}
                          style={{
                            background: "#eff6ff",
                            color: "#1e40af",
                            border: "none",
                            borderRadius: 16,
                            marginBottom: 8,
                          }}
                        >
                          {skill}
                        </Tag>
                      ))}
                    </div>
                  </Col>
                  <Col span={12}>
                    <Divider
                      orientation="left"
                      style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                    >
                      <Text strong style={{ fontSize: 16 }}>
                        Languages
                      </Text>
                    </Divider>
                    <Text style={{ color: "#374151" }}>
                      {data.languages || "Language proficiency"}
                    </Text>
                  </Col>
                </Row>

                {/* Certifications */}
                {data.certifications && (
                  <div style={{ marginBottom: 24 }}>
                    <Divider
                      orientation="left"
                      style={{ borderColor: "#3b82f6", borderWidth: 2 }}
                    >
                      <Text strong style={{ fontSize: 16 }}>
                        Certifications & Awards
                      </Text>
                    </Divider>
                    <Text style={{ color: "#374151", whiteSpace: "pre-line" }}>
                      {data.certifications}
                    </Text>
                  </div>
                )}

                <Divider />
                <Text
                  style={{
                    textAlign: "center",
                    display: "block",
                    fontSize: 12,
                    color: "#6b7280",
                  }}
                >
                  Generated with SkillId - DigitalSkillers
                </Text>
              </div>

              <div style={{ textAlign: "center", marginTop: 16 }}>
                <Text type="secondary">
                  Your CV will be optimized for both human readers and Applicant
                  Tracking Systems (ATS)
                </Text>
              </div>
            </Col>
          </Row>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Text type="secondary">
              Tip: Use the "Download PDF" button to generate a print-ready PDF.
              For best ATS results, keep content concise and use standard
              section headings.
            </Text>
          </div>
        </div>
      </Layout.Content>
    </Layout>
  );
};

export default CvIdMaker;
