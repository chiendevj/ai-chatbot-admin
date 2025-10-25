import React, { useEffect, useRef, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Colors } from "../../constants/color";
import {
  ButtonCustom,
  CardCustom,
  TagPageCustom,
} from "../../components/common";
import DropdownCustom from "../../components/common/single-dropdown-custom";
import {
  FILTER_DAYS,
  FILTER_HOURS,
  FILTER_MONTHS,
} from "../../constants/time-filter";
import type { TAnalysisMessage } from "../../api/message-api";
import { MessagesAnalysisType } from "../../constants/enum";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export enum Period {
  DAILY = "Daily",
  MONTHLY = "Monthly",
}

type MessagesChartProps = {
  data: TAnalysisMessage[];
  period: Period;
  time: MessagesAnalysisType;
  onPeriodChange: (period: Period) => void;
  onChange: (scope: number) => void;
};

const RATIO = 3 / 2;
const MAX_Y_SCALE = 50;

const MessagesChart: React.FC<MessagesChartProps> = ({
  data,
  period,
  time,
  onPeriodChange,
  onChange,
}) => {
  const filterTimes = Object.entries(MessagesAnalysisType);
  let scope;
  let filter;
  let labels;
  const [isAM, setIsAM] = useState(true);

  switch (period) {
    case Period.DAILY:
      filter = FILTER_DAYS;
      labels = FILTER_HOURS;
      scope = filterTimes
        .filter((item) => item[0].split("_")[0] === "D")
        .map((item) => item[1])
        .indexOf(time);
      break;
    case Period.MONTHLY:
      filter = FILTER_MONTHS;
      labels = FILTER_DAYS.map((item) => item.label);
      scope = filterTimes
        .filter((item) => item[0].split("_")[0] === "M")
        .map((item) => item[1])
        .indexOf(time);
      break;
  }
  if (scope === -1) {
    onChange(0);
  }

  labels =
    period === Period.MONTHLY || isAM
      ? labels.slice(0, 12)
      : labels.slice(12, 24);

  data =
    period === Period.MONTHLY || isAM ? data.slice(0, 12) : data.slice(12, 24);

  const suggestedMax = Math.ceil(
    Math.max(
      ...data.map((item) => item.aiMessagesCount),
      ...data.map((item) => item.userMessagesCount),
      MAX_Y_SCALE * (1 / RATIO),
    ) * RATIO,
  );

  const stepSize = MAX_Y_SCALE / 10;

  const chartData = {
    labels,
    datasets: [
      {
        label: "AI Messages",
        data: data.map((item) => item.aiMessagesCount),
        backgroundColor: Colors.blue[400],
      },
      {
        label: "User Messages",
        data: data.map((item) => item.userMessagesCount),
        backgroundColor: Colors.green[400],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, labels: { color: Colors.gray[900] } },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        stacked: false,
        ticks: { color: Colors.gray[900] },
        grid: { color: Colors.gray[200] },
      },
      y: {
        stacked: false,
        beginAtZero: true,
        ticks: { color: Colors.gray[900], stepSize },
        grid: { color: Colors.gray[200] },
        suggestedMax,
      },
    },
  };

  const chartRef = useRef<any>(null);

  const handleSetScope = (value: string) => {
    const foundScope = filter.find((scope) => scope.value === value);
    const convertedValue = parseInt(foundScope?.value ?? "undefined");

    if (
      !isNaN(convertedValue) &&
      convertedValue !== undefined &&
      convertedValue >= 0 &&
      convertedValue < filter.length
    ) {
      onChange(convertedValue);
    }
  };

  const handleChangeScope = (direction: "prev" | "next") => {
    switch (direction) {
      case "prev":
        onChange(scope <= 0 ? filter.length - 1 : scope - 1);
        break;
      case "next":
        onChange(scope >= filter.length - 1 ? 0 : scope + 1);
        break;
    }
  };

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.resize();
    }
  }, []);

  return (
    <CardCustom className="shadow-md text-center">
      <TagPageCustom
        title={
          (period === Period.DAILY ? "Messages Per Hour" : "Messages Per Day") +
          " In " +
          filter[scope]?.label
        }
      />
      <div className="w-[1010px] inline-block">
        <p className="my-3 text-center">
          <small>
            <i>
              * The data illustrates how many AI messages and user messages were
              sent in each hourly segment, helping to identify peak usage times
              during the selected period.
            </i>
          </small>
        </p>
      </div>
      <div className="flex flex-row mt-3 gap-5 justify-center items-center">
        <div className="flex flex-col w-[300px] justify-center items-center gap-4 ms-4">
          <span className="block text-lg font-bold text-gray-700">
            Data Filters
          </span>

          <div className="flex flex-row justify-between w-full">
            <span className="block text-base font-medium text-gray-700 me-3">
              Time Range
            </span>
            <DropdownCustom
              label={period}
              variant="outline"
              size="sm"
              items={Object.values(Period).map((value) => ({
                label: value,
                value: value,
              }))}
              onSelect={(value) => onPeriodChange(value as Period)}
            />
          </div>

          <div className="flex flex-row justify-between w-full">
            <span className="block text-base font-medium text-gray-700 me-3">
              Usage {period === Period.DAILY ? "Day" : "Month"}
            </span>
            <DropdownCustom
              label={filter[scope]?.label ?? "There is nothing to select"}
              variant="outline"
              size="sm"
              disabled={!filter[scope]?.label}
              items={filter}
              onSelect={handleSetScope}
            />
          </div>

          {period === Period.DAILY && (
            <div className="flex flex-row justify-between w-full">
              <span className="block text-base font-medium text-gray-700 me-3">
                Time Segmentation
              </span>
              <DropdownCustom
                label={isAM ? "AM" : "PM"}
                variant="outline"
                size="sm"
                items={[
                  {
                    label: "AM",
                    value: "AM",
                  },
                  {
                    label: "PM",
                    value: "PM",
                  },
                ]}
                onSelect={(value) => setIsAM(value === "AM")}
              />
            </div>
          )}

          <div className="flex flex-row gap-2">
            <ButtonCustom
              onClick={() => handleChangeScope("prev")}
              label="Prev"
              variant="outline"
              size="sm"
            />

            <ButtonCustom
              onClick={() => handleChangeScope("next")}
              label="Next"
              variant="outline"
              size="sm"
            />
          </div>
        </div>

        <div className="h-[400px] w-[800px]">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </CardCustom>
  );
};

export default MessagesChart;
