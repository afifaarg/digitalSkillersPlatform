// components/BlogSection.js
import React from "react";
import { Row, Col, Card, Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

const BlogSection = () => {
  const blogPosts = [
    {
      title: "How to Set Your Freelance Rates in 2023",
      category: "Freelancing Tips",
      description:
        "Learn the strategies top freelancers use to price their services competitively while maximizing earnings.",
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Building Effective Remote Teams",
      category: "For Employers",
      description:
        "Discover how to assemble and manage high-performing teams with freelancers from around the world.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "The Future of Digital Skills in 2023",
      category: "Industry News",
      description:
        "Which skills are in highest demand? We analyze the trends shaping the digital workforce.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <section id="blog" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-dark mb-4">
            Informative Content & Blog
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest trends, tips, and insights in the
            freelancing and digital skills world.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <Row gutter={[24, 24]}>
          {blogPosts.map((post, index) => (
            <Col key={index} xs={24} md={8}>
              <Card
                cover={
                  <img
                    alt={post.title}
                    src={post.image}
                    className="h-48 object-cover"
                  />
                }
                className="hover:shadow-lg transition duration-300"
              >
                <div className="text-xs text-primary font-semibold mb-2">
                  {post.category}
                </div>
                <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.description}</p>
                <Button type="link" className="text-primary p-0">
                  Read More <ArrowRightOutlined className="text-sm" />
                </Button>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-12">
          <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
