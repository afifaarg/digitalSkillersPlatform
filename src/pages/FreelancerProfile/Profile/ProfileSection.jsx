import { Button, Empty, Popconfirm, Space } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";

export const ProfileSection = ({
	title,
	addLabel,
	onAdd,
	isEmpty,
	emptyText,
	children,
}) => (
	<section className='rounded-xl border border-slate-200 bg-white'>
		<header className='flex items-center justify-between border-b border-slate-100 px-6 py-4'>
			<h3 className='m-0 text-base font-semibold text-slate-900'>{title}</h3>
			<Button type='primary' icon={<PlusOutlined />} onClick={onAdd}>
				{addLabel}
			</Button>
		</header>
		<div className='p-6'>
			{isEmpty ? (
				<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyText}>
					<Button onClick={onAdd}>{addLabel}</Button>
				</Empty>
			) : (
				children
			)}
		</div>
	</section>
);

export const ItemCard = ({
	icon,
	title,
	subtitle,
	meta,
	children,
	onEdit,
	onDelete,
}) => (
	<div className='flex gap-4 rounded-lg border border-slate-200 p-4 transition-colors hover:border-slate-300'>
		<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600'>
			{icon}
		</div>

		<div className='min-w-0 flex-1'>
			<p className='m-0 font-medium text-slate-900'>{title}</p>
			{subtitle && <p className='m-0 text-sm text-slate-600'>{subtitle}</p>}
			{meta && <p className='mb-0 mt-1 text-xs text-slate-500'>{meta}</p>}
			{children}
		</div>

		<Space size={0} align='start'>
			<Button
				type='text'
				size='small'
				icon={<EditOutlined />}
				onClick={onEdit}
				aria-label='Edit'
			/>
			<Popconfirm
				title='Delete this item?'
				okText='Delete'
				okButtonProps={{ danger: true }}
				onConfirm={onDelete}
			>
				<Button
					type='text'
					size='small'
					danger
					icon={<DeleteOutlined />}
					aria-label='Delete'
				/>
			</Popconfirm>
		</Space>
	</div>
);

export const formatMonth = (date, fallback = "") =>
	date
		? new Date(date).toLocaleDateString("en-US", {
				year: "numeric",
				month: "short",
			})
		: fallback;
