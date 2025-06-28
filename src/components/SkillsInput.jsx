// components/common/SkillsInput.jsx
import { useState } from 'react';
import { Tag, Input } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const SkillsInput = ({ value = [], onChange }) => {
  const [inputValue, setInputValue] = useState('');
  const [inputVisible, setInputVisible] = useState(false);

  const handleClose = (removedTag) => {
    const newTags = value.filter(tag => tag !== removedTag);
    onChange(newTags);
  };

  const showInput = () => {
    setInputVisible(true);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    if (inputValue && value.indexOf(inputValue) === -1) {
      onChange([...value, inputValue]);
    }
    setInputValue('');
    setInputVisible(false);
  };

  return (
    <div className="skills-input">
      {value.map((tag, index) => {
        return (
          <Tag 
            key={tag} 
            closable 
            onClose={() => handleClose(tag)}
            className="mb-2"
          >
            {tag}
          </Tag>
        );
      })}
      {inputVisible ? (
        <Input
          type="text"
          size="small"
          className="w-32"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputConfirm}
          onPressEnter={handleInputConfirm}
          autoFocus
        />
      ) : (
        <Tag onClick={showInput} className="cursor-pointer">
          <PlusOutlined /> New Skill
        </Tag>
      )}
    </div>
  );
};

export default SkillsInput;