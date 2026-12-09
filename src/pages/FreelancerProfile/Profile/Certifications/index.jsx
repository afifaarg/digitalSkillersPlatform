import { useState } from "react";
import { Col, Row } from "antd";
import { SafetyCertificateOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectFreelancerProfile } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../../customHooks/useToken";
import {
	addCertificationAsync,
	deleteCertificationAsync,
	updateCertificationAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import CertificationFormModal from "./components/CertificationFormModal";
import { ItemCard, ProfileSection, formatMonth } from "../ProfileSection";
import { useResultModal } from "../useResultModal";

const Certifications = () => {
	const dispatch = useDispatch();
	const { getIdUser } = useToken();
	const { data: profileData } = useSelector(selectFreelancerProfile);
	const { handleResponse, resultModal } = useResultModal();

	const [form, setForm] = useState({ open: false, item: null });
	const openForm = (item = null) => setForm({ open: true, item });
	const closeForm = () => setForm({ open: false, item: null });

	const handleSubmit = (values) => {
		const payload = {
			freelancer: getIdUser(),
			...(form.item && { id: form.item.id }),
			...values,
			issue_date: formatDateOnly(values.issue_date),
		};
		dispatch(
			(form.item ? updateCertificationAsync : addCertificationAsync)(
				payload,
				handleResponse,
			),
		);
		closeForm();
	};

	const certifications = profileData.certifications || [];

	return (
		<>
			<ProfileSection
				title='Certifications'
				addLabel='Add certification'
				emptyText='No certifications added yet'
				isEmpty={certifications.length === 0}
				onAdd={() => openForm()}
			>
				<Row gutter={[16, 16]}>
					{certifications.map((cert) => (
						<Col xs={24} lg={12} key={cert.id}>
							<ItemCard
								icon={<SafetyCertificateOutlined />}
								title={cert.name}
								subtitle={cert.issuing_organization}
								meta={`Issued ${formatMonth(cert.issue_date, "—")}`}
								onEdit={() => openForm(cert)}
								onDelete={() =>
									dispatch(
										deleteCertificationAsync({ id: cert.id }, handleResponse),
									)
								}
							>
								{cert.credential_url && (
									<a
										href={cert.credential_url}
										target='_blank'
										rel='noopener noreferrer'
										className='mt-2 inline-block text-sm text-blue-600 hover:underline'
									>
										View credential
									</a>
								)}
							</ItemCard>
						</Col>
					))}
				</Row>
			</ProfileSection>

			{resultModal}

			{form.open && (
				<CertificationFormModal
					visible={form.open}
					onCancel={closeForm}
					onSubmit={handleSubmit}
					initialValues={form.item || {}}
				/>
			)}
		</>
	);
};

export default Certifications;
