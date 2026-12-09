import { useState } from "react";
import { Col, Row } from "antd";
import { BookOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectFreelancerProfile } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../../customHooks/useToken";
import {
	addEducationAsync,
	deleteEducationAsync,
	updateEducationAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import EducationFormModal from "./components/EducationFormModal";
import { ItemCard, ProfileSection, formatMonth } from "../ProfileSection";
import { useResultModal } from "../useResultModal";

const Education = () => {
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
			start_date: formatDateOnly(values.start_date),
			end_date: formatDateOnly(values.end_date),
		};
		dispatch(
			(form.item ? updateEducationAsync : addEducationAsync)(
				payload,
				handleResponse,
			),
		);
		closeForm();
	};

	const educations = profileData.educations || [];

	return (
		<>
			<ProfileSection
				title='Education'
				addLabel='Add education'
				emptyText='No education added yet'
				isEmpty={educations.length === 0}
				onAdd={() => openForm()}
			>
				<Row gutter={[16, 16]}>
					{educations.map((edu) => (
						<Col xs={24} lg={12} key={edu.id}>
							<ItemCard
								icon={<BookOutlined />}
								title={edu.degree}
								subtitle={[edu.institution, edu.field_of_study]
									.filter(Boolean)
									.join(" · ")}
								meta={`${formatMonth(edu.start_date)} – ${formatMonth(
									edu.end_date,
								)}`}
								onEdit={() => openForm(edu)}
								onDelete={() =>
									dispatch(deleteEducationAsync({ id: edu.id }, handleResponse))
								}
							/>
						</Col>
					))}
				</Row>
			</ProfileSection>

			{resultModal}

			{form.open && (
				<EducationFormModal
					visible={form.open}
					onCancel={closeForm}
					onSubmit={handleSubmit}
					initialValues={form.item || {}}
				/>
			)}
		</>
	);
};

export default Education;
