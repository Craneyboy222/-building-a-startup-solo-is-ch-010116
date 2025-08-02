import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value?: moment.Moment;
  onChange: (time: moment.Moment | null) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return <TimePicker value={value} onChange={onChange} className="w-full" aria-label="Time Picker" />;
};

export default CustomTimePicker;
