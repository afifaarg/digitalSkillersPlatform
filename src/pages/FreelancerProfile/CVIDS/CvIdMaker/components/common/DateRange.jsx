import React from "react";
import { Typography } from "antd";
import { dateRangeStyle } from "../../styles";

const { Text } = Typography;

const DateRange = ({ start, end, format = "date" }) => {
  const displayText =
    start && end
      ? format === "year"
        ? `${start} - ${end}`
        : `${start} - ${end}`
      : format === "year"
      ? "Graduation Date"
      : "Dates";

  return <Text>{displayText}</Text>;
};

export default React.memo(DateRange);
