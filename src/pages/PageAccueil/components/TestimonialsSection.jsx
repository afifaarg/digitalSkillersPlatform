// components/TestimonialsSection.js
import React from "react";
import { Row, Col, Card } from "antd";
import { StarFilled } from "@ant-design/icons";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Freelance Designer",
      quote:
        '"DigitalSkillers has completely transformed my freelance career. I\'ve connected with amazing clients and my income has doubled in just six months."',
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "CEO, TechStart Inc.",
      quote:
        '"As a startup, finding affordable yet talented developers was challenging. DigitalSkillers helped us build our entire tech team with top-notch professionals."',
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
    },
    {
      name: "Emma Rodriguez",
      role: "Freelance Developer",
      quote:
        '"The training courses helped me upskill quickly, and the platform connected me with international clients I wouldn\'t have found otherwise."',
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 4.5,
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarFilled key={i} className="text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<StarFilled key="half" className="text-yellow-400" />);
    }

    return stars;
  };

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-dark mb-4">
            What Our Community Says
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from freelancers and employers who have found success through
            DigitalSkillers.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <Row gutter={[24, 24]}>
          {testimonials.map((testimonial, index) => (
            <Col key={index} xs={24} md={8}>
              <Card className="bg-gray-50 h-full">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-4">
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "{testimonial.quote}"
                </p>
                <div className="mt-4">{renderStars(testimonial.rating)}</div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};

export default TestimonialsSection;
