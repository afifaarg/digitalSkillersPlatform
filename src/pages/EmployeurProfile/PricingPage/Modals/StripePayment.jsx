import React, { useState } from "react";
import { Card, Button, Modal, message, Spin, Alert } from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
	selectConfirmPaiement,
	selectSubscribeToPlan,
} from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import {
	confirmPaiementAsync,
	logoutAsync,
	subscribeToPlanAsync,
} from "../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import useToken from "../../../../customHooks/useToken";

// Stripe
import { loadStripe } from "@stripe/stripe-js";
import {
	Elements,
	CardElement,
	useStripe,
	useElements,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(
	"pk_test_51SQnv6JCipn1apbebWrChb47Fk4xGE2oWQO1FZDNvx5jNBdtY3mcu7NaHcuN3p6Wo58XDUVG8NcryEL9AEaboWMp00vUXhdJMi",
);

const StripePaymentForm = ({
	selectedPlan,
	onPaymentSuccess,
	onPaymentError,
}) => {
	const { data, loading } = useSelector(selectSubscribeToPlan);
	const dispatch = useDispatch();
	const { refreshToken } = useToken();
	const stripe = useStripe();
	const elements = useElements();
	const navigate = useNavigate();

	const [processing, setProcessing] = useState(false);

	const isFreeTrial = Boolean(selectedPlan?.freeTrial);

	const formatPrice = (plan) => {
		if (plan?.freeTrial) return "Free trial";
		if (plan?.priceSurDevis) return "Custom quote";
		return `${parseFloat(plan?.price).toLocaleString("en-US")} ${plan?.currency}/month`;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!isFreeTrial && (!stripe || !elements)) return;

		setProcessing(true);

		let paymentMethodId;

		// Free trial: skip Stripe and submit without a payment method
		if (!isFreeTrial) {
			const { error, paymentMethod } = await stripe.createPaymentMethod({
				type: "card",
				card: elements.getElement(CardElement),
			});

			if (error) {
				setProcessing(false);
				onPaymentError(error.message);
				return;
			}
			paymentMethodId = paymentMethod.id;
		}

		const startDate = new Date().toISOString();
		const endDate = new Date();
		endDate.setDate(endDate.getDate() + selectedPlan.duration_days);

		const subscriptionPayload = {
			plan: selectedPlan.id,
			start_date: startDate,
			end_date: endDate.toISOString(),
			is_active: false,
			...(paymentMethodId && { payment_method_id: paymentMethodId }),
		};

		dispatch(subscribeToPlanAsync(subscriptionPayload, handleResponse));
	};

	const handleResponse = async (isError, result) => {
		console.log("Payment response from backend:", { isError, result });
		setProcessing(false);
		if (isError) onPaymentError("Payment failed. Please try again.");
		else if (result.requires_action) {
			let payment_intent_id = result.payment_intent_id;
			let plan_id = result.plan_id;
			const resultStripe = await stripe.confirmCardPayment(
				result.client_secret,
			);

			if (resultStripe.error) {
				onPaymentError(resultStripe.error.message);
			} else if (resultStripe.paymentIntent.status === "succeeded") {
				dispatch(
					confirmPaiementAsync(
						{ payment_intent_id: payment_intent_id, plan_id: plan_id },
						(isError, result) => {
							if (!isError) {
								onPaymentSuccess();
							} else {
								onPaymentError("Failed to confirm payment.");
							}
						},
					),
				);
			}
		} else onPaymentSuccess();
	};
	const { loading: loadingConfirmation } = useSelector(selectConfirmPaiement);
	return (
		<Spin
			spinning={loadingConfirmation || loading}
			size='large'
			tip={isFreeTrial ? "Activating trial..." : "Processing payment..."}
		>
			<form onSubmit={handleSubmit}>
				<div
					style={{
						marginBottom: "16px",
						padding: "12px",
						backgroundColor: "#f5f5f5",
						borderRadius: "6px",
					}}
				>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							marginBottom: "8px",
						}}
					>
						<span>Plan:</span>
						<strong>{selectedPlan?.name_plan}</strong>
					</div>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							marginBottom: "8px",
						}}
					>
						<span>Amount:</span>
						<strong>{formatPrice(selectedPlan)}</strong>
					</div>
					<div style={{ display: "flex", justifyContent: "space-between" }}>
						<span>Duration:</span>
						<strong>{selectedPlan?.duration_days} days</strong>
					</div>
				</div>

				{!isFreeTrial && (
					<div style={{ marginBottom: "16px" }}>
						<label>Card Details</label>
						<div
							style={{
								padding: "12px",
								border: "1px solid #d9d9d9",
								borderRadius: "4px",
							}}
						>
							<CardElement options={{ hidePostalCode: true }} />
						</div>
					</div>
				)}

				<Button
					type='primary'
					htmlType='submit'
					loading={processing}
					disabled={processing}
					style={{ width: "100%", height: "45px", fontSize: "16px" }}
				>
					{processing
						? "Processing..."
						: isFreeTrial
							? "Start Free Trial"
							: `Pay ${formatPrice(selectedPlan)}`}
				</Button>

				{!isFreeTrial && (
					<div style={{ textAlign: "center", marginTop: "12px" }}>
						<p style={{ fontSize: "12px", color: "#999", marginTop: "8px" }}>
							Your payment is secure and encrypted
						</p>
					</div>
				)}
			</form>
		</Spin>
	);
};

const StripePayment = ({
	selectedPlan,
	setSelectedPlan,
	stripeModalVisible,
	setStripeModalVisible,
}) => {
	const [paymentResult, setPaymentResult] = useState(null);
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { refreshToken } = useToken();

	const handlePaymentSuccess = () => {
		setPaymentResult({
			type: "success",
			title: selectedPlan.freeTrial
				? "Trial Activated!"
				: "Payment Successful!",
			message: `You have successfully subscribed to ${selectedPlan.name_plan}.`,
		});

		setTimeout(() => {
			setStripeModalVisible(false);
			setSelectedPlan(null);
			message.success(
				`Congratulations! You are now subscribed to ${selectedPlan.name_plan}`,
			);
			dispatch(
				logoutAsync(refreshToken, () => {
					localStorage.clear();
					navigate("/login");
				}),
			);
		}, 3000);
	};

	const handlePaymentError = (msg) => {
		setPaymentResult({
			type: "error",
			title: selectedPlan?.freeTrial ? "Activation Failed" : "Payment Failed",
			message: msg,
		});
	};

	return (
		<Modal
			title={
				<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
					<CreditCardOutlined />
					<span>
						{selectedPlan?.freeTrial ? "Free Trial" : "Secure Payment"} -{" "}
						{selectedPlan?.name_plan}
					</span>
				</div>
			}
			open={stripeModalVisible}
			onCancel={() => setStripeModalVisible(false)}
			footer={null}
			width={500}
		>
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
							<Spin size='large' />
							<p style={{ marginTop: "8px", color: "#666" }}>
								Redirecting to dashboard...
							</p>
						</div>
					)}
				</div>
			) : (
				<Elements stripe={stripePromise}>
					<StripePaymentForm
						selectedPlan={selectedPlan}
						onPaymentSuccess={handlePaymentSuccess}
						onPaymentError={handlePaymentError}
					/>
				</Elements>
			)}
		</Modal>
	);
};

export default StripePayment;
