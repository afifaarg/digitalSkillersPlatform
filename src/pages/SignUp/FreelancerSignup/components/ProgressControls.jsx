import React from "react";
import { Button } from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
} from "@ant-design/icons";

const ProgressControls = ({
  current,
  steps,
  prev,
  next,
  onFinish,
  loading = false,
}) => {
  return (
    <div className="steps-action mt-8 flex justify-between items-center">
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
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              Next
            </span>
          </Button>
        ) : (
          <Button
            type="primary"
            onClick={onFinish}
            size="large"
            loading={loading}
            className="rounded-lg"
            icon={<CheckOutlined />}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              {loading ? "Processing..." : "Complete Registration"}
            </span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProgressControls;
