// components/common/FileUpload.jsx
import { Upload, Button, List } from 'antd';
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons';

const FileUpload = ({ fileList, onChange }) => {
  const props = {
    onRemove: (file) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      onChange(newFileList);
    },
    beforeUpload: (file) => {
      onChange([...fileList, file]);
      return false;
    },
    fileList,
    multiple: true,
  };

  return (
    <div className="file-upload">
      <Upload {...props}>
        <Button icon={<UploadOutlined />}>Select Files</Button>
      </Upload>
      
      {fileList.length > 0 && (
        <List
          className="mt-4"
          dataSource={fileList}
          renderItem={(file) => (
            <List.Item
              actions={[
                <Button 
                  type="text" 
                  icon={<DeleteOutlined />} 
                  onClick={() => props.onRemove(file)}
                />
              ]}
            >
              <List.Item.Meta
                title={file.name}
                description={`${(file.size / 1024).toFixed(2)} KB`}
              />
            </List.Item>
          )}
        />
      )}
    </div>
  );
};

export default FileUpload;