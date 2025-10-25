import React from "react";
import { Colors } from "../../constants/color";

type ProgressBarProps = {
  value: number;
};

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  let level;
  if (value < 10) {
    level = Colors.red;
  } else if (value < 100) {
    level = Colors.yellow;
  } else {
    level = Colors.green;
  }

  return (
    <div className="w-full h-5 bg-gray-200 rounded-2xl shadow-sm">
      <div
        className={`bg-${level} h-full relative transition-all duration-500 ease-in-out rounded-2xl`}
        style={{ width: `${Math.max(2, value)}%`, background: level[200] }}
      >
        <span
          className="absolute w-7 h-7 right-0 text-[8px] font-medium rounded-full -translate-y-1/6 flex items-center justify-center"
          style={{ background: level[300], color: level[700] }}
        >
          {value}%
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
