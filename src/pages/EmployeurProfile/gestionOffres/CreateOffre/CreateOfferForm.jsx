// components/Offers/CreateOfferForm.jsx
import { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Select, 
  DatePicker, 
  InputNumber, 
  Upload, 
  message,
  Divider,
  Space
} from 'antd';
import { UploadOutlined, PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import FileUpload from '../../../../components/FileUpload';
import SkillsInput from '../../../../components/SkillsInput';

const { TextArea } = Input;
const { Option } = Select;

const CreateOfferForm = ({ onFinish }) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);

  const onFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const handleSubmit = (values) => {
    const formData = new FormData();
    
    // Append all form values
    Object.keys(values).forEach(key => {
      if (Array.isArray(values[key])) {
        values[key].forEach(item => formData.append(key, item));
      } else {
        formData.append(key, values[key]);
      }
    });
    
    // Append files
    fileList.forEach(file => {
      formData.append('attachments', file.originFileObj);
    });
    
    onFinish(formData);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      className="create-offer-form"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-2">
          <Form.Item
            name="title"
            label="Job Title"
            rules={[{ required: true, message: 'Please input the job title!' }]}
          >
            <Input placeholder="e.g. Senior React Developer" />
          </Form.Item>
        </div>
        
        <Form.Item
          name="scope"
          label="Scope of Work"
          rules={[{ required: true, message: 'Please select the scope!' }]}
        >
          <Select placeholder="Select scope">
            <Option value="one-time">One-time Mission</Option>
            <Option value="ongoing">Ongoing Project</Option>
          </Select>
        </Form.Item>
        
        <Form.Item
          name="duration"
          label="Duration (weeks)"
          rules={[{ required: true, message: 'Please input the duration!' }]}
        >
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        
        <Form.Item
          name="grade"
          label="Experience Level"
          rules={[{ required: true, message: 'Please select experience level!' }]}
        >
          <Select placeholder="Select level">
            <Option value="junior">Junior</Option>
            <Option value="mid">Mid-level</Option>
            <Option value="senior">Senior</Option>
            <Option value="expert">Expert</Option>
          </Select>
        </Form.Item>
        
        <Form.Item
          name="budget"
          label="Budget ($)"
          rules={[{ required: true, message: 'Please input the budget!' }]}
        >
          <InputNumber 
            min={0} 
            formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} 
            parser={value => value.replace(/\$\s?|(,*)/g, '')} 
            style={{ width: '100%' }} 
          />
        </Form.Item>
        
        <Form.Item
          name="budgetType"
          label="Budget Type"
          rules={[{ required: true, message: 'Please select budget type!' }]}
        >
          <Select placeholder="Select type">
            <Option value="fixed">Fixed Price</Option>
            <Option value="hourly">Hourly Rate</Option>
          </Select>
        </Form.Item>
      </div>
      
      <Divider>Skills Required</Divider>
      
      <Form.Item
        name="skills"
        label="Required Skills"
        rules={[{ required: true, message: 'Please add at least one skill!' }]}
      >
        <SkillsInput />
      </Form.Item>
      
      <Divider>Job Description</Divider>
      
      <Form.Item
        name="description"
        label="Detailed Description"
        rules={[{ required: true, message: 'Please input the job description!' }]}
      >
        <TextArea rows={6} placeholder="Describe the job responsibilities, requirements, and any other important details..." />
      </Form.Item>
      
      <Divider>Attachments</Divider>
      
      <Form.Item label="Supporting Documents">
        <FileUpload fileList={fileList} onChange={onFileChange} />
      </Form.Item>
      
      <Form.Item className="mt-8">
        <Button type="primary" htmlType="submit" size="large">
          Create Job Offer
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CreateOfferForm;