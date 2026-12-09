import { useState } from "react";
import { Col, Row } from "antd";
import { SolutionOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectFreelancerProfile } from "../../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../../customHooks/useToken";
import {
	addExperienceAsync,
	deleteExperienceAsync,
	updateExperienceAsync,
} from "../../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { formatDateOnly } from "../../../../global/Utils/helperFunctions";
import ExperienceFormModal from "./components/ExperienceFormModal";
import { ItemCard, ProfileSection, formatMonth } from "../ProfileSection";
import { useResultModal } from "../useResultModal";

const Experience = () => {
	const dispatch = useDispatch();
	const { getIdUser } = useToken();
	const { data: profileData } = useSelector(selectFreelancerProfile);
	const { handleResponse, resultModal } = useResultModal();

	// `form.open` controls the modal, `form.item` is the entry being edited (null = new)
	const [form, setForm] = useState({ open: false, item: null });
	const openForm = (item = null) => setForm({ open: true, item });
	const closeForm = () => setForm({ open: false, item: null });

	const handleSubmit = (values) => {
		const payload = {
			freelancer: getIdUser(),
			...(form.item && { id: form.item.id }),
			...values,
			start_date: formatDateOnly(values.start_date),
			end_date: values.end_date ? formatDateOnly(values.end_date) : null,
			current: values.current || false,
		};
		dispatch(
			(form.item ? updateExperienceAsync : addExperienceAsync)(
				payload,
				handleResponse,
			),
		);
		closeForm();
	};

	const experiences = profileData.work_experiences || [];

	return (
		<>
			<ProfileSection
				title='Work experience'
				addLabel='Add experience'
				emptyText='No work experience added yet'
				isEmpty={experiences.length === 0}
				onAdd={() => openForm()}
			>
				<Row gutter={[16, 16]}>
					{experiences.map((exp) => (
						<Col xs={24} lg={12} key={exp.id}>
							<ItemCard
								icon={<SolutionOutlined />}
								title={exp.position}
								subtitle={exp.company}
								meta={`${formatMonth(exp.start_date)} – ${
									exp.current ? "Present" : formatMonth(exp.end_date, "Present")
								}`}
								onEdit={() => openForm(exp)}
								onDelete={() =>
									dispatch(
										deleteExperienceAsync({ id: exp.id }, handleResponse),
									)
								}
							>
								{exp.description && (
									<p className='mb-0 mt-2 text-sm leading-relaxed text-slate-600'>
										{exp.description}
									</p>
								)}
							</ItemCard>
						</Col>
					))}
				</Row>
			</ProfileSection>

			{resultModal}

			{form.open && (
				<ExperienceFormModal
					visible={form.open}
					onCancel={closeForm}
					onSubmit={handleSubmit}
					initialValues={form.item || {}}
				/>
			)}
		</>
	);
};

export default Experience;
