// components/AboutSection.js
import React from "react";
import { Row, Col, Button, List } from "antd";
import { CheckOutlined, ArrowRightOutlined } from "@ant-design/icons";

const AboutSection = () => {
  const features = [
    "Vetted professionals with proven skills",
    "Secure payment and project management",
    "Dedicated support throughout your project",
  ];

  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-dark mb-4">
            About DigitalSkillers
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <img
              src="https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="About DigitalSkillers"
              className="rounded-lg shadow-lg w-full"
            />
          </Col>
          <Col xs={24} md={12}>
            <h3 className="text-2xl font-semibold mb-4">
              Connecting Talent with Opportunity
            </h3>
            <p className="text-gray-600 mb-6">
              DigitalSkillers is a premier platform that brings together skilled
              freelancers and businesses looking for digital expertise. Our
              mission is to create meaningful connections that drive success for
              both parties.
            </p>

            <List
              dataSource={features}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<CheckOutlined className="text-primary" />}
                    description={item}
                  />
                </List.Item>
              )}
              className="mb-6"
            />

            <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
              Learn More
            </Button>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default AboutSection;
