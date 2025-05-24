// components/TrainingSection.js
import React from "react";
import { Row, Col, Card, Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

const TrainingSection = () => {
  const courses = [
    {
      title: "Mastering Client Communication",
      type: "For Freelancers",
      description:
        "Learn how to effectively communicate with clients, manage expectations, and build long-term relationships.",
      image:
        "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      price: "DZD 500000",
    },
    {
      title: "Managing Remote Teams",
      type: "For Employers",
      description:
        "Essential skills for employers to effectively manage and collaborate with remote freelancers and teams.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      price: "DZD 500000",
    },
    {
      title: "Advanced Digital Marketing",
      type: "For Freelancers",
      description:
        "Take your digital marketing skills to the next level with advanced strategies and techniques.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      price: "DZD 500000",
    },
  ];

  return (
    <section id="training" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-dark mb-4">
            Skill Development Training
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enhance your skills with our specialized training programs for both
            freelancers and employers.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <Row gutter={[24, 24]}>
          {courses.map((course, index) => (
            <Col key={index} xs={24} md={12} lg={8}>
              <Card
                cover={
                  <img
                    alt={course.title}
                    src={course.image}
                    className="h-48 object-cover"
                  />
                }
                className="hover:shadow-lg transition duration-300"
              >
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  {course.type}
                </div>
                <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <Row justify="space-between" align="middle">
                  <Col>
                    <div className="text-primary font-bold">{course.price}</div>
                  </Col>
                  <Col>
                    <Button type="primary">Enroll Now</Button>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-12">
          <Button
            type="default"
            size="large"
            icon={<ArrowRightOutlined />}
            className="border-primary text-primary"
          >
            Browse All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
