import React from "react";
import { Button } from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
} from "@ant-design/icons";

const ProgressControls = ({ current, steps, prev, next, onFinish }) => {
  return (
    <div className="steps-action mt-8 flex justify-between">
      <div>
        {current > 0 && (
          <Button
            onClick={prev}
            size="large"
            className="rounded-lg"
            icon={<ArrowLeftOutlined />}
          >
            Previous
          </Button>
        )}
      </div>
      <div>
        {current < steps.length - 1 ? (
          <Button
            type="primary"
            onClick={next}
            size="large"
            className="rounded-lg"
            icon={<ArrowRightOutlined />}
          >
            Next
          </Button>
        ) : (
          <Button
            type="primary"
            onClick={onFinish}
            size="large"
            className="rounded-lg"
            icon={<CheckOutlined />}
          >
            Complete Registration
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProgressControls;