import React from "react";
import { Button, Space } from "antd";

const ProgressControls = ({
  current,
  steps,
  prev,
  next,
  onFinish,
  loading,
}) => {
  return (
    <div className="mt-8 text-right">
      <Space>
        {current > 0 && (
          <Button onClick={prev} size="large">
            Previous
          </Button>
        )}
        {current < steps.length - 1 && (
          <Button type="primary" onClick={next} size="large">
            Next
          </Button>
        )}
        {current === steps.length - 1 && (
          <Button
            type="primary"
            onClick={onFinish}
            size="large"
            loading={loading}
          >
            Submit
          </Button>
        )}
      </Space>
    </div>
  );
};

export default ProgressControls;
