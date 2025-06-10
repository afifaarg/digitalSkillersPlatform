// avatarUtils.js
export const generateInitialsAvatar = (name) => {
  const colors = [
    '#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1',
    '#13c2c2', '#eb2f96', '#fa8c16', '#a0d911'
  ];
  
  const initials = name.split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase();
  
  const color = colors[initials.charCodeAt(0) % colors.length];
  
  return `https://dummyimage.com/200x200/${color.substring(1)}/ffffff.png&text=${initials}`;
};