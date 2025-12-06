import React from 'react';
import {
  Menu,
  Button,
  Card,
  Row,
  Col,
  List,
  Steps,
  Space,
  Grid,
  Layout,
  Typography,
  Divider
} from 'antd';
import {
  CheckOutlined,
  TeamOutlined,
  LineChartOutlined,
  RobotOutlined,
  GlobalOutlined,
  DollarOutlined,
  BlockOutlined,
  MessageOutlined,
  FileTextOutlined,
  ProjectOutlined,
  BulbOutlined,
  UserOutlined,
  SearchOutlined,
  FileDoneOutlined,
  RocketOutlined,
  LinkedinOutlined,
  TwitterOutlined,
  FacebookOutlined,
  MenuOutlined
} from '@ant-design/icons';

const { Header, Footer, Content } = Layout;
const { Title, Text, Paragraph } = Typography;
const { useBreakpoint } = Grid;

const PageAccueil = () => {
  const screens = useBreakpoint();
  const isMobile = !screens.lg;

  const features = [
    {
      icon: <TeamOutlined />,
      title: "Centralized professional profiles",
      description: "All your profiles and skills in one organized and accessible place."
    },
    {
      icon: <LineChartOutlined />,
      title: "Evaluation and scoring system",
      description: "Evaluate and score skills to identify the best talents."
    },
    {
      icon: <RobotOutlined />,
      title: "Intelligent matching",
      description: "Identify relevant skills through our advanced algorithm."
    },
    {
      icon: <MessageOutlined />,
      title: "Integrated messaging",
      description: "Communicate directly with talents without leaving the platform."
    },
    {
      icon: <FileTextOutlined />,
      title: "Automatic document generation",
      description: "Contracts, invoices and documents generated automatically."
    },
    {
      icon: <ProjectOutlined />,
      title: "Project progress tracking",
      description: "Track in real time the progress of all your projects and deliverables."
    }
  ];

  const freelancerBenefits = [
    "Smart CV creation",
    "Public and shareable professional profile",
    "Skills portfolio",
    "ATS-friendly PDF export",
    "Tracking of collaborations and projects",
    "Messaging with organizations"
  ];

  const companyBenefits = [
    "Search for talents using advanced filters",
    "Publish professional needs",
    "Receive suggestions via our AI matching",
    "Analyze profiles through scoring and evaluations",
    "Automatically generate administrative documents",
    "Track project progress and deliverables"
  ];

  const whyItems = [
    {
      icon: <BlockOutlined />,
      title: "A complete SaaS tool",
      description: "Everything is integrated: profiles, CVs, documents, discussions, project tracking."
    },
    {
      icon: <DollarOutlined />,
      title: "No commissions",
      description: "Your organization manages its collaborations directly, without per-project fees."
    },
    {
      icon: <GlobalOutlined />,
      title: "A global pool of digital talent",
      description: "Verified profiles from different countries and sectors."
    },
    {
      icon: <RobotOutlined />,
      title: "AI & automation",
      description: "Automatic matching, intelligent scoring, document generation."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Create your space",
      description: "Company or talent, you create your account and profile."
    },
    {
      number: "2",
      title: "Define your needs",
      description: "Skills sought, projects to structure, documents to generate."
    },
    {
      number: "3",
      title: "Collaborate and track",
      description: "Messaging, milestones, documents: everything is integrated."
    },
    {
      number: "4",
      title: "Automate your administration",
      description: "Contracts, invoices, purchase orders — generated automatically."
    }
  ];

  const footerLinks = {
    quickLinks: ["Home", "About", "Services", "Contact"],
    solutions: ["For companies", "For freelancers", "Skill ID", "HER Skills"]
  };

  return (
    <Layout className="min-h-screen bg-gray-50 font-poppins">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('./bgImage.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-[#0f1c2e]/70"></div>
        
        <div className="relative z-10">
          {/* Header */}
          <Header className="bg-transparent px-4 lg:px-16 py-5 flex justify-between items-center">
            {isMobile ? (
              <Button
                icon={<MenuOutlined />}
                className="lg:hidden text-white border-none"
                style={{ background: 'transparent' }}
              />
            ) : (
              <Menu
                mode="horizontal"
                className="bg-transparent border-none"
                items={[
                  { key: 'home', label: 'Home', className: 'text-white hover:text-cyan' },
                  { key: 'about', label: 'About us', className: 'text-white hover:text-cyan' },
                  { key: 'services', label: 'Services', className: 'text-white hover:text-cyan' },
                  { key: 'contact', label: 'Contact us', className: 'text-white hover:text-cyan' },
                  {
                    key: 'her-skills',
                    label: (
                      <Button 
                        className="bg-white text-darkblue font-bold rounded-full hover:opacity-80"
                        style={{ border: 'none' }}
                      >
                        HER Skills
                      </Button>
                    )
                  }
                ]}
              />
            )}
          </Header>

          {/* Hero Content */}
          <Content className="flex flex-col items-center w-full mx-auto py-8 lg:py-20 px-4">
            <div className="max-w-full lg:max-w-[600px] mb-10 lg:mb-0 text-center lg:text-left">
              <Title 
                level={1} 
                className="text-3xl lg:text-5xl font-bold mb-6 text-white leading-tight"
              >
                The SaaS solution that simplifies the recruitment, organization, and assessment of digital talent.
              </Title>

              <Paragraph className="text-lg lg:text-xl mb-8 text-white leading-relaxed">
                A professional solution to manage profiles, skills, collaborations and documents in one place.
              </Paragraph>

              <Space 
                direction={isMobile ? "vertical" : "horizontal"} 
                size="large" 
                className="w-full lg:w-auto"
              >
                <Button
                  className="bg-cyan border-none py-6 px-8 rounded-full text-base font-medium hover:opacity-80 hover:shadow-lg text-darkblue"
                  size="large"
                >
                  Create Your Skill ID
                </Button>
                
                <Button
                  className="bg-white border-none py-6 px-8 rounded-full text-base font-medium hover:opacity-80 hover:shadow-lg text-darkblue"
                  size="large"
                >
                  For Companies
                </Button>
                
                <Button
                  className="bg-transparent border-2 border-white text-white py-6 px-8 rounded-full text-base font-medium hover:bg-white hover:text-darkblue"
                  size="large"
                >
                  For Skillers
                </Button>
              </Space>
            </div>
          </Content>
        </div>
      </section>

      {/* What Digital Skillers Does */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Title 
              level={2} 
              className="text-3xl lg:text-4xl font-bold text-darkblue mb-4 relative section-title"
              style={{ display: 'inline-block' }}
            >
              What Digital Skillers Does
            </Title>
            <Paragraph className="text-lg text-gray-600 max-w-3xl mx-auto">
              Digital Skillers is a SaaS platform built for digital talent management. We help companies identify the right profiles and structure their collaborations using intelligent, streamlined tools:
            </Paragraph>
          </div>

          <Row gutter={[24, 24]}>
            {features.map((feature, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <Card
                  className="bg-gray-50 rounded-xl border-none hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  hoverable
                >
                  <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center mb-6">
                    <div className="text-cyan text-xl">
                      {feature.icon}
                    </div>
                  </div>
                  <Title level={4} className="text-darkblue mb-3">
                    {feature.title}
                  </Title>
                  <Text className="text-gray-600">{feature.description}</Text>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="mt-12 text-center">
            <Text className="text-lg font-semibold text-darkblue block">
              No intermediaries. No commissions.
            </Text>
            <Text className="text-gray-600">
              Just a professional tool designed to simplify talent management.
            </Text>
          </div>
        </div>
      </section>

      {/* For Digital Professionals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <Title 
                level={2} 
                className="text-3xl lg:text-4xl font-bold text-darkblue mb-6 relative section-title"
              >
                For Digital Professionals
              </Title>
              
              <Paragraph className="text-lg text-gray-600 mb-6">
                Develop your professional identity with the Skill ID, a complete space to showcase your skills, experiences and achievements.
              </Paragraph>

              <List
                dataSource={freelancerBenefits}
                renderItem={(item) => (
                  <List.Item className="border-none px-0">
                    <CheckOutlined className="text-cyan mr-3" />
                    <Text className="text-gray-700">{item}</Text>
                  </List.Item>
                )}
              />

              <Paragraph className="mt-6 text-lg font-medium text-darkblue">
                Your Skill ID becomes your digital professional identity card.
              </Paragraph>

              <Button
                className="bg-cyan text-darkblue py-6 px-8 rounded-full font-medium mt-8 hover:opacity-80 hover:shadow-lg border-none"
                size="large"
              >
                Create my Skill ID
              </Button>
            </Col>
            
            <Col xs={24} lg={12}>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="./freelancers.jpg" 
                  alt="Skill ID" 
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '500px' }}
                />
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* For Companies */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12} order={isMobile ? 2 : 1}>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="./employers.webp" 
                  alt="Companies" 
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '500px' }}
                />
              </div>
            </Col>
            
            <Col xs={24} lg={12} order={isMobile ? 1 : 2}>
              <Title 
                level={2} 
                className="text-3xl lg:text-4xl font-bold text-darkblue mb-6 relative section-title"
              >
                For Companies
              </Title>
              
              <Paragraph className="text-lg text-gray-600 mb-6">
                Access a complete digital talent management tool: analysis, selection, organization, documentation and work control.
              </Paragraph>

              <List
                dataSource={companyBenefits}
                renderItem={(item) => (
                  <List.Item className="border-none px-0">
                    <CheckOutlined className="text-cyan mr-3" />
                    <Text className="text-gray-700">{item}</Text>
                  </List.Item>
                )}
              />

              <Paragraph className="mt-6 text-lg font-medium text-darkblue">
                A complete system, designed for modern HR teams, startups, SMEs and large organizations.
              </Paragraph>

              <Button
                className="bg-yellow text-darkblue py-6 px-8 rounded-full font-medium mt-8 hover:opacity-80 hover:shadow-lg border-none"
                size="large"
              >
                Company Access
              </Button>
            </Col>
          </Row>
        </div>
      </section>

      {/* Why Digital Skillers? */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Title level={2} className="text-3xl lg:text-4xl font-bold mb-4 text-white">
              Why Digital Skillers?
            </Title>
          </div>

          <Row gutter={[24, 24]}>
            {whyItems.map((item, index) => (
              <Col xs={24} md={12} key={index}>
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                      <div className="text-darkblue text-xl">
                        {item.icon}
                      </div>
                    </div>
                    <Title level={4} className="text-white m-0">
                      {item.title}
                    </Title>
                  </div>
                  <Text className="text-gray-200">{item.description}</Text>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* How It Works? */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Title 
              level={2} 
              className="text-3xl lg:text-4xl font-bold text-darkblue mb-4 relative section-title"
              style={{ display: 'inline-block' }}
            >
              How It Works?
            </Title>
          </div>

          <Row gutter={[24, 48]}>
            {steps.map((step, index) => (
              <Col xs={24} sm={12} lg={6} key={index} className="text-center">
                <div className="step-number w-10 h-10 rounded-full bg-cyan text-darkblue flex items-center justify-center font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <Title level={4} className="text-darkblue mb-3">
                  {step.title}
                </Title>
                <Text className="text-gray-600">{step.description}</Text>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Title 
            level={2} 
            className="text-3xl lg:text-4xl font-bold text-darkblue mb-6 relative section-title"
            style={{ display: 'inline-block' }}
          >
            Mission
          </Title>
          
          <Paragraph className="text-lg text-gray-600 mb-6">
            Our mission is to build the first all-in-one solution dedicated to digital skills management.
          </Paragraph>
          
          <Paragraph className="text-lg text-gray-600 mb-8">
            We want to enable companies worldwide to identify the right talents, collaborate easily and automate everything administrative.
          </Paragraph>
          
          <Text className="text-xl font-semibold text-darkblue">
            Digital Skillers makes talent management faster, clearer and smarter.
          </Text>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-darkblue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Title level={2} className="text-3xl lg:text-4xl font-bold mb-6 text-white">
            Ready to transform your talent management?
          </Title>
          
          <Paragraph className="text-lg mb-8 max-w-2xl mx-auto text-gray-200">
            Join Digital Skillers today and discover how our SaaS platform can simplify your recruitment and collaboration processes.
          </Paragraph>
          
          <Space direction={isMobile ? "vertical" : "horizontal"} size="large">
            <Button
              className="bg-cyan text-darkblue py-6 px-8 rounded-full font-medium hover:opacity-80 hover:shadow-lg border-none"
              size="large"
            >
              Get Started Now
            </Button>
            
            <Button
              className="bg-transparent border-2 border-white text-white py-6 px-8 rounded-full font-medium hover:bg-white hover:text-darkblue"
              size="large"
            >
              Request a Demo
            </Button>
          </Space>
        </div>
      </section>

      {/* Footer */}
      <Footer className="bg-gray-800 text-white py-12 px-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[48, 48]}>
            <Col xs={24} md={6}>
              <Title level={3} className="text-white mb-4">DigitalSkillers</Title>
              <Text className="text-gray-400">
                The SaaS solution that simplifies the recruitment, organization and assessment of digital talent.
              </Text>
            </Col>
            
            <Col xs={24} md={6}>
              <Title level={4} className="text-white mb-4">Quick Links</Title>
              <List
                dataSource={footerLinks.quickLinks}
                renderItem={(item) => (
                  <List.Item className="border-none px-0 py-1">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </List.Item>
                )}
              />
            </Col>
            
            <Col xs={24} md={6}>
              <Title level={4} className="text-white mb-4">Solutions</Title>
              <List
                dataSource={footerLinks.solutions}
                renderItem={(item) => (
                  <List.Item className="border-none px-0 py-1">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </List.Item>
                )}
              />
            </Col>
            
            <Col xs={24} md={6}>
              <Title level={4} className="text-white mb-4">Contact</Title>
              <Text className="text-gray-400 block mb-2">
                Email: contact@thedigitalskillers.com
              </Text>
              
              <Space size="large" className="mt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <LinkedinOutlined className="text-xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <TwitterOutlined className="text-xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <FacebookOutlined className="text-xl" />
                </a>
              </Space>
            </Col>
          </Row>
          
          <Divider className="border-gray-700 my-8" />
          
          <div className="text-center text-gray-400">
            <Text>&copy; 2023 DigitalSkillers. All rights reserved.</Text>
          </div>
        </div>
      </Footer>
    </Layout>
  );
};

export default PageAccueil;