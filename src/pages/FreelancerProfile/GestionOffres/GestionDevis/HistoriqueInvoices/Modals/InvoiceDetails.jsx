import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Tag,
  Modal,
  Descriptions,
  Divider,
  message,
} from "antd";
import { PrinterOutlined } from "@ant-design/icons";
import { useParams } from "react-router-dom";

const InvoiceDetails = ({
  selectedInvoice,
  isViewModalVisible,
  setIsViewModalVisible,
}) => {
  const { id } = useParams();
  const handlePrint = (invoice) => {
    console.log("Printing invoice:", invoice.id);
    message.success(`Printing invoice v${invoice.version_number}`);

    const printWindow = window.open("", "_blank");
    const itemsHtml = invoice.items
      .map(
        (item) => `
      <tr>
        <td>${item.description}</td>
        <td>${item.quantity}</td>
        <td>$${item.unit_price}</td>
        <td>$${item.total_price}</td>
      </tr>
    `
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice v${invoice.version_number}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
            .details { margin: 20px 0; }
            .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .items-table th, .items-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            .items-table th { background-color: #f5f5f5; }
            .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
            .footer { margin-top: 30px; text-align: center; color: #666; }
            .role-badge { position: absolute; top: 10px; right: 10px; background: #f0f0f0; padding: 5px 10px; border-radius: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>INVOICE v${invoice.version_number}</h1>
            <p>Contract ID: ${id}</p>
            <p>Status: ${invoice.status.toUpperCase()}</p>
          </div>
          <div class="details">
            <p><strong>Created Date:</strong> ${new Date(
              invoice.created_at
            ).toLocaleDateString()}</p>
            <p><strong>Due Date:</strong> ${new Date(
              invoice.due_date
            ).toLocaleDateString()}</p>
          </div>
          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div class="total">
            Total Amount: $${invoice.total_amount}
          </div>
          <div class="footer">
            <p>Generated on ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      paid: "green",
      overdue: "red",
      draft: "blue",
      accepted: "green",
      update_requested: "orange",
    };
    return colors[status] || "default";
  };
  return (
    <Modal
      title={`Invoice Details - v${selectedInvoice?.version_number}`}
      open={isViewModalVisible}
      onCancel={() => setIsViewModalVisible(false)}
      footer={[
        <Button key="close" onClick={() => setIsViewModalVisible(false)}>
          Close
        </Button>,
        <Button
          key="print"
          type="primary"
          icon={<PrinterOutlined />}
          onClick={() => handlePrint(selectedInvoice)}
        >
          Print
        </Button>,
      ]}
      width={800}
    >
      {selectedInvoice && (
        <>
          <Descriptions bordered column={2} style={{ marginBottom: 20 }}>
            <Descriptions.Item label="Version" span={1}>
              v{selectedInvoice.version_number}
            </Descriptions.Item>
            <Descriptions.Item label="Status" span={1}>
              <Tag color={getStatusColor(selectedInvoice.status)}>
                {selectedInvoice.status.toUpperCase()}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Created Date" span={1}>
              {new Date(selectedInvoice.created_at).toLocaleDateString()}
            </Descriptions.Item>
            <Descriptions.Item label="Due Date" span={1}>
              {new Date(selectedInvoice.due_date).toLocaleDateString()}
            </Descriptions.Item>
            <Descriptions.Item label="Total Amount" span={2}>
              <strong>${selectedInvoice.total_amount}</strong>
            </Descriptions.Item>
          </Descriptions>

          <Divider>Invoice Items</Divider>

          <Table
            dataSource={selectedInvoice.items}
            rowKey="id"
            pagination={false}
            size="small"
            columns={[
              {
                title: "Description",
                dataIndex: "description",
                key: "description",
              },
              {
                title: "Quantity",
                dataIndex: "quantity",
                key: "quantity",
                align: "center",
                width: 80,
              },
              {
                title: "Unit Price",
                dataIndex: "unit_price",
                key: "unit_price",
                align: "right",
                width: 100,
                render: (price) => `$${price}`,
              },
              {
                title: "Total Price",
                dataIndex: "total_price",
                key: "total_price",
                align: "right",
                width: 100,
                render: (price) => `$${price}`,
              },
            ]}
            summary={() => (
              <Table.Summary>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0} colSpan={3} align="right">
                    <strong>Grand Total:</strong>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="right">
                    <strong>${selectedInvoice.total_amount}</strong>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            )}
          />
        </>
      )}
    </Modal>
  );
};
export default InvoiceDetails;
