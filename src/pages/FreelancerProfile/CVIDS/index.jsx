import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Descriptions, Tag, Typography } from "antd";

const { Title } = Typography;

const CVIDS = () => {
  const [cvs, setCvs] = useState([]);
  const [selectedCv, setSelectedCv] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    // Simuler les données (à remplacer par un appel API)
    const data = [
      {
        id: 1,
        freelancer: 1,
        name: "Jane Doe",
        title: "Frontend Developer",
        email: "jane.doe@example.com",
        phone: "+213 555 123 456",
        location: "Algiers, Algeria",
        website: "https://janedoe.dev",
        summary:
          "Creative and detail-oriented frontend developer with 3+ years of experience building responsive and user-friendly web interfaces.",
        photo: null,
        experience: [
          {
            role: "Frontend Developer",
            company: "DIVATECH",
            start_date: "2023-01-10",
            end_date: "2024-08-15",
            description:
              "Developed and maintained modern web interfaces using React and Tailwind CSS.",
          },
          {
            role: "Web Developer Intern",
            company: "CERIST",
            start_date: "2022-07-01",
            end_date: "2022-12-30",
            description:
              "Assisted in backend development using Django and database integration.",
          },
        ],
        education: [
          {
            degree: "Master in Software Engineering",
            institution:
              "University of Science and Technology Houari Boumediene",
            start_year: 2019,
            end_year: 2021,
          },
          {
            degree: "Bachelor in Computer Science",
            institution: "University of Algiers",
            start_year: 2016,
            end_year: 2019,
          },
        ],
        skills: [
          "JavaScript",
          "React.js",
          "Django",
          "Tailwind CSS",
          "REST APIs",
        ],
        languages: "Arabic, English, French",
        certifications: "Google Frontend Developer Certificate",
      },
    ];

    setCvs(data);
  }, []);

  const showDetails = (cv) => {
    setSelectedCv(cv);
    setIsModalVisible(true);
  };

  const handleClose = () => {
    setIsModalVisible(false);
    setSelectedCv(null);
  };

  const columns = [
    {
      title: "Nom",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Titre",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Téléphone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button type="link" onClick={() => showDetails(record)}>
          Détails
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <Title level={2}>Liste des CVs</Title>
      <Table
        dataSource={cvs}
        columns={columns}
        rowKey="id"
        pagination={false}
      />

      {selectedCv && (
        <Modal
          title={`Détails du CV - ${selectedCv.name}`}
          open={isModalVisible}
          onCancel={handleClose}
          footer={[
            <Button key="close" onClick={handleClose}>
              Fermer
            </Button>,
          ]}
          width={800}
        >
          <Descriptions bordered column={1} size="middle">
            <Descriptions.Item label="Nom">{selectedCv.name}</Descriptions.Item>
            <Descriptions.Item label="Titre">
              {selectedCv.title}
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {selectedCv.email}
            </Descriptions.Item>
            <Descriptions.Item label="Téléphone">
              {selectedCv.phone}
            </Descriptions.Item>
            <Descriptions.Item label="Localisation">
              {selectedCv.location}
            </Descriptions.Item>
            <Descriptions.Item label="Site Web">
              <a href={selectedCv.website} target="_blank" rel="noreferrer">
                {selectedCv.website}
              </a>
            </Descriptions.Item>
            <Descriptions.Item label="Résumé">
              {selectedCv.summary}
            </Descriptions.Item>
            <Descriptions.Item label="Compétences">
              {selectedCv.skills.map((skill) => (
                <Tag key={skill} color="blue">
                  {skill}
                </Tag>
              ))}
            </Descriptions.Item>
            <Descriptions.Item label="Langues">
              {selectedCv.languages}
            </Descriptions.Item>
            <Descriptions.Item label="Certification">
              {selectedCv.certifications}
            </Descriptions.Item>
            <Descriptions.Item label="Expérience">
              {selectedCv.experience.map((exp, idx) => (
                <div key={idx}>
                  <strong>
                    {exp.role} - {exp.company}
                  </strong>
                  <br />
                  {exp.start_date} → {exp.end_date}
                  <br />
                  <em>{exp.description}</em>
                  <hr />
                </div>
              ))}
            </Descriptions.Item>
            <Descriptions.Item label="Éducation">
              {selectedCv.education.map((edu, idx) => (
                <div key={idx}>
                  <strong>{edu.degree}</strong> - {edu.institution}
                  <br />
                  {edu.start_year} → {edu.end_year}
                  <hr />
                </div>
              ))}
            </Descriptions.Item>
          </Descriptions>
        </Modal>
      )}
    </div>
  );
};

export default CVIDS;
