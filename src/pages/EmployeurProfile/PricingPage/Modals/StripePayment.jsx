const StripePayment = ({ stripeModalVisible, setStripeModalVisible }) => {
  return (
    <Modal
      title={
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CreditCardOutlined />
          <span>Secure Payment - {selectedPlan?.name_plan}</span>
        </div>
      }
      open={stripeModalVisible}
      onCancel={() => !paymentProcessing && setStripeModalVisible(false)}
      footer={null}
      width={500}
      closable={!paymentProcessing}>
      {paymentResult ? (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <Alert
            message={paymentResult.title}
            description={paymentResult.message}
            type={paymentResult.type}
            showIcon
            style={{ marginBottom: "20px" }}
          />
          {paymentResult.type === "success" && (
            <div style={{ marginTop: "16px" }}>
              <Spin size="large" />
              <p style={{ marginTop: "8px", color: "#666" }}>
                Redirecting to dashboard...
              </p>
            </div>
          )}
        </div>
      ) : (
        <Form
          form={paymentForm}
          layout="vertical"
          onFinish={handleSubmitStripePayment}>
          <div
            style={{
              marginBottom: "16px",
              padding: "12px",
              backgroundColor: "#f5f5f5",
              borderRadius: "6px",
            }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}>
              <span>Plan:</span>
              <strong>{selectedPlan?.name_plan}</strong>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}>
              <span>Amount:</span>
              <strong>{formatPrice(selectedPlan)}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Duration:</span>
              <strong>{selectedPlan?.duration_days} days</strong>
            </div>
          </div>

          <Form.Item
            label="Card Number"
            name="cardNumber"
            rules={[
              { required: true, message: "Please enter your card number" },
              {
                pattern: /^[0-9]{16}$/,
                message: "Please enter a valid 16-digit card number",
              },
            ]}>
            <Input
              placeholder="1234 5678 9012 3456"
              maxLength={16}
              addonBefore={<CreditCardOutlined />}
            />
          </Form.Item>

          <div style={{ display: "flex", gap: "16px" }}>
            <Form.Item
              label="Expiry Date"
              name="expiryDate"
              rules={[
                { required: true, message: "Please enter expiry date" },
                {
                  pattern: /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
                  message: "Format: MM/YY",
                },
              ]}
              style={{ flex: 1 }}>
              <Input placeholder="MM/YY" maxLength={5} />
            </Form.Item>

            <Form.Item
              label="CVV"
              name="cvv"
              rules={[
                { required: true, message: "Please enter CVV" },
                { pattern: /^[0-9]{3,4}$/, message: "3 or 4 digits" },
              ]}
              style={{ flex: 1 }}>
              <Input placeholder="123" maxLength={4} />
            </Form.Item>
          </div>

          <Form.Item
            label="Cardholder Name"
            name="cardholderName"
            rules={[
              { required: true, message: "Please enter cardholder name" },
            ]}>
            <Input placeholder="John Doe" />
          </Form.Item>

          <div style={{ marginTop: "24px" }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={paymentProcessing}
              disabled={paymentProcessing}
              style={{ width: "100%", height: "45px", fontSize: "16px" }}>
              {paymentProcessing
                ? "Processing Payment..."
                : `Pay ${formatPrice(selectedPlan)}`}
            </Button>

            <div style={{ textAlign: "center", marginTop: "12px" }}>
              <img
                src="/api/placeholder/200/40"
                alt="Secure Payment"
                style={{ height: "24px", opacity: 0.7 }}
              />
              <p style={{ fontSize: "12px", color: "#999", marginTop: "8px" }}>
                Your payment is secure and encrypted
              </p>
            </div>
          </div>
        </Form>
      )}
    </Modal>
  );
};
export default StripePayment;
