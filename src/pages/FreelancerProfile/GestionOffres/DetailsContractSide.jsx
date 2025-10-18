import React, { useEffect, useState } from "react";
import { Card, Avatar, Button, Divider, Alert } from "antd";
import {
  DollarOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
  CloseCircleFilled,
  CalendarOutlined,
  FileDoneOutlined,
  PauseCircleOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";

const DetailsContractSide = ({ contract, handleCreateInvoice }) => {
  return (
    <div className="w-full lg:w-80 flex flex-col gap-4">
      {/* Client Information */}
      <Card className="shadow-sm">
        <div className="flex items-center mb-4">
          <Avatar size={48} icon={<UserOutlined />} />
          <div className="ml-3">
            <h4 className="font-semibold text-gray-900">
              {contract.employer_username}
            </h4>
            <p className="text-gray-600 text-sm">Client</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center text-gray-600">
            <CalendarOutlined className="mr-2" />
            <span>
              Started{" "}
              {contract.start_date
                ? dayjs(contract.start_date).format("MMM D, YYYY")
                : "Not started"}
            </span>
          </div>
          <div className="flex items-center text-gray-600">
            <FileDoneOutlined className="mr-2" />
            <span>Status: {contract.status_display}</span>
          </div>
        </div>

        <Divider className="my-4" />

        <h4 className="font-semibold mb-3 text-gray-900">Contract Details</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-1 border-b">
            <span className="text-gray-600">Type:</span>
            <span className="font-medium">{contract.payment_type_display}</span>
          </div>
          {contract.hourly_rate && (
            <div className="flex justify-between py-1 border-b">
              <span className="text-gray-600">Rate:</span>
              <span className="font-medium">${contract.hourly_rate}/hr</span>
            </div>
          )}
          {contract.estimated_hours && (
            <div className="flex justify-between py-1 border-b">
              <span className="text-gray-600">Est. Hours:</span>
              <span className="font-medium">{contract.estimated_hours}</span>
            </div>
          )}
        </div>
      </Card>

      {/* Actions */}
      <Card title="Actions" className="shadow-sm">
        {contract.status === "under_review" && (
          <Alert
            message="Contract Under Review"
            description="Waiting for client to review and accept the contract."
            type="info"
            showIcon
            icon={<ClockCircleOutlined />}
          />
        )}

        {contract.status === "active" && (
          <div className="flex flex-col space-y-3">
            {/* <Button icon={<PlayCircleOutlined />} type="primary" block>
                  Start Work
                </Button> */}
            <Button
              icon={<DollarOutlined />}
              onClick={handleCreateInvoice}
              block
            >
              Create Invoice
            </Button>
            <Button icon={<CloseCircleFilled />} block danger>
              Cancel Contract
            </Button>
          </div>
        )}

        {contract.status === "in_progress" && (
          <div className="flex flex-col space-y-3">
            <Button
              icon={<DollarOutlined />}
              onClick={handleCreateInvoice}
              type="primary"
              block
            >
              Create Invoice
            </Button>
            <Button icon={<FileTextOutlined />} type="dashed" block>
              Submit Work
            </Button>
            <Button
              icon={<CheckCircleOutlined />}
              block
              className="bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600"
            >
              Mark as Complete
            </Button>
            <Button icon={<PauseCircleOutlined />} block danger>
              Pause Contract
            </Button>
          </div>
        )}

        {contract.status === "completed" && (
          <Alert
            message="Contract Completed"
            description="All work has been delivered and approved."
            type="success"
            showIcon
            icon={<CheckCircleFilled />}
          />
        )}

        {(contract.status === "rejected" ||
          contract.status === "terminated") && (
          <Alert
            message={
              contract.status === "rejected"
                ? "Contract Rejected"
                : "Contract Terminated"
            }
            description={
              contract.status === "rejected"
                ? "This contract offer was rejected by the client."
                : "This contract has been terminated."
            }
            type="error"
            showIcon
          />
        )}
      </Card>
    </div>
  );
};
export default DetailsContractSide;
