import { useState } from "react";
import { useDispatch } from "react-redux";
import ResultModal from "../../../components/ResultModal";
import useToken from "../../../customHooks/useToken";
import { profileFreelancerAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const useResultModal = () => {
	const dispatch = useDispatch();
	const { getIdUser } = useToken();
	const [state, setState] = useState({ open: false, type: "", message: "" });

	const handleResponse = (isError, error) =>
		setState({
			open: true,
			type: isError ? "error" : "success",
			message: isError
				? error || "Something went wrong. Please check your information."
				: "Saved successfully.",
		});

	const close = () => {
		setState((s) => ({ ...s, open: false }));
		dispatch(profileFreelancerAsync(getIdUser()));
	};

	const resultModal = state.open && (
		<ResultModal
			modalVisible={state.open}
			modalMessage={state.message}
			closeModal={close}
			setModalVisible={(open) => setState((s) => ({ ...s, open }))}
			modalType={state.type}
		/>
	);

	return { handleResponse, resultModal };
};

export { useResultModal };
