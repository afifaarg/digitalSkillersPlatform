import React from "react";
import { Button } from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  WomanOutlined,
  CrownOutlined,
} from "@ant-design/icons";

const ProgressControls = ({ 
  current, 
  steps, 
  prev, 
  next, 
  onFinish, 
  loading = false,
  isFemaleTheme = false // Add this prop with default value
}) => {
  // Theme configuration for female theme
  const themeConfig = {
    primaryColor: isFemaleTheme ? '#e91e63' : '#1890ff',
    hoverColor: isFemaleTheme ? '#be185d' : '#096dd9',
    textColor: isFemaleTheme ? '#831843' : '#000000',
    borderColor: isFemaleTheme ? '#e91e63' : '#d9d9d9',
  };

  // Custom button styles for female theme
  const primaryButtonStyle = isFemaleTheme ? {
    backgroundColor: themeConfig.primaryColor,
    borderColor: themeConfig.primaryColor,
    boxShadow: '0 2px 0 rgba(233, 30, 99, 0.1)',
  } : {};

  const primaryButtonHoverStyle = isFemaleTheme ? {
    backgroundColor: themeConfig.hoverColor,
    borderColor: themeConfig.hoverColor,
    transform: 'translateY(-1px)',
    boxShadow: '0 4px 8px rgba(233, 30, 99, 0.2)',
  } : {};

  const defaultButtonStyle = isFemaleTheme ? {
    color: themeConfig.primaryColor,
    borderColor: themeConfig.primaryColor,
  } : {};

  const defaultButtonHoverStyle = isFemaleTheme ? {
    color: themeConfig.hoverColor,
    borderColor: themeConfig.hoverColor,
    backgroundColor: '#fdf2f8',
    transform: 'translateY(-1px)',
  } : {};

  return (
    <div className="steps-action mt-8 flex justify-between items-center">
      <div>
        {current > 0 && (
          <Button
            onClick={prev}
            size="large"
            className="rounded-lg transition-all duration-300"
            icon={<ArrowLeftOutlined />}
            style={defaultButtonStyle}
            onMouseEnter={(e) => {
              if (isFemaleTheme) {
                e.target.style.color = themeConfig.hoverColor;
                e.target.style.borderColor = themeConfig.hoverColor;
                e.target.style.backgroundColor = '#fdf2f8';
                e.target.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={(e) => {
              if (isFemaleTheme) {
                e.target.style.color = themeConfig.primaryColor;
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.backgroundColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            {isFemaleTheme ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ArrowLeftOutlined />
                Previous Step
              </span>
            ) : (
              'Previous'
            )}
          </Button>
        )}
      </div>

      {/* Progress indicator for female theme */}
      {isFemaleTheme && (
        <div className="flex-1 text-center mx-4">
          <div className="flex items-center justify-center space-x-2">
            <span 
              className="text-sm font-medium"
              style={{ color: themeConfig.textColor }}
            >
              Step {current + 1} of {steps.length}
            </span>
            <div className="flex space-x-1">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index <= current 
                      ? 'bg-pink-500' 
                      : 'bg-gray-300'
                  }`}
                  style={{
                    backgroundColor: index <= current 
                      ? themeConfig.primaryColor 
                      : '#d1d5db'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div>
        {current < steps.length - 1 ? (
          <Button
            type="primary"
            onClick={next}
            size="large"
            className="rounded-lg transition-all duration-300"
            icon={isFemaleTheme ? <CrownOutlined /> : <ArrowRightOutlined />}
            style={primaryButtonStyle}
            onMouseEnter={(e) => {
              if (isFemaleTheme) {
                e.target.style.backgroundColor = themeConfig.hoverColor;
                e.target.style.borderColor = themeConfig.hoverColor;
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(233, 30, 99, 0.2)';
              }
            }}
            onMouseLeave={(e) => {
              if (isFemaleTheme) {
                e.target.style.backgroundColor = themeConfig.primaryColor;
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 0 rgba(233, 30, 99, 0.1)';
              }
            }}
          >
            {isFemaleTheme ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                Continue
                <CrownOutlined />
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                Next
                <ArrowRightOutlined />
              </span>
            )}
          </Button>
        ) : (
          <Button
            type="primary"
            onClick={onFinish}
            size="large"
            loading={loading}
            className="rounded-lg transition-all duration-300"
            icon={isFemaleTheme ? <WomanOutlined /> : <CheckOutlined />}
            style={primaryButtonStyle}
            onMouseEnter={(e) => {
              if (isFemaleTheme && !loading) {
                e.target.style.backgroundColor = themeConfig.hoverColor;
                e.target.style.borderColor = themeConfig.hoverColor;
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(233, 30, 99, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (isFemaleTheme && !loading) {
                e.target.style.backgroundColor = themeConfig.primaryColor;
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 0 rgba(233, 30, 99, 0.1)';
              }
            }}
          >
            {isFemaleTheme ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {loading ? 'Creating Your Account...' : 'Join HER Community'}
                {!loading && <WomanOutlined />}
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {loading ? 'Processing...' : 'Complete Registration'}
                {!loading && <CheckOutlined />}
              </span>
            )}
          </Button>
        )}
      </div>

      {/* Add custom styles for hover effects */}
      <style jsx>{`
        .transition-all {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        ${isFemaleTheme ? `
          .ant-btn-primary:hover {
            background-color: ${themeConfig.hoverColor} !important;
            border-color: ${themeConfig.hoverColor} !important;
          }
          
          .ant-btn-default:hover {
            color: ${themeConfig.hoverColor} !important;
            border-color: ${themeConfig.hoverColor} !important;
            background-color: #fdf2f8 !important;
          }
        ` : ''}
      `}</style>
    </div>
  );
};

export default ProgressControls;