import { Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

export default function Page404() {
	const navigate = useNavigate();

	return (
		<div className='min-h-screen flex flex-col items-center justify-center gap-4'>
			<h1 className='text-2xl font-semibold'>404 - Page Not Found</h1>
			<Button
				type='primary'
				icon={<ArrowLeftOutlined />}
				onClick={() => navigate(-1)}
			>
				Go Back
			</Button>
		</div>
	);
}
