import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Colors } from "../../constants/color";
import type { TQuantityLatestDocument } from "../../api/document-api";
import dayjs from "dayjs";
import { CardCustom, TagPageCustom } from "../../components/common";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

type DocumentsOverviewChartProps = {
  data: TQuantityLatestDocument[];
};

const RATIO = 3 / 2;
const MAX_Y_SCALE = 10;

const DocumentsOverviewChart: React.FC<DocumentsOverviewChartProps> = ({
  data,
}) => {
  const chartData = {
    labels: data.map((item) => dayjs().month(item.month).format("MMM")),
    datasets: [
      {
        label: "Pending",
        data: data.map((item) => item.pending),
        borderColor: Colors.gray[300],
        backgroundColor: Colors.gray[300],
        tension: 0.3,
        fill: false,
      },
      {
        label: "Progressing",
        data: data.map((item) => item.progressing),
        borderColor: Colors.yellow[300],
        backgroundColor: Colors.yellow[300],
        tension: 0.3,
        fill: false,
      },
      {
        label: "Done",
        data: data.map((item) => item.done),
        borderColor: Colors.green[300],
        backgroundColor: Colors.green[300],
        tension: 0.3,
        fill: false,
      },
    ],
  };
  const suggestedMax = Math.ceil(
    Math.max(
      ...data.map((d) => d.pending),
      ...data.map((d) => d.progressing),
      ...data.map((d) => d.done),
      MAX_Y_SCALE * (1 / RATIO),
    ) * RATIO,
  );
  const stepSize = MAX_Y_SCALE / 10;

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: Colors.gray[900], stepSize },
        suggestedMax,
      },
    },
  };

  return (
    <CardCustom className="w-full p-4 bg-white rounded-xl shadow-md text-center">
      <TagPageCustom title="Documents Overview" />
      <div className="w-[800px] inline-block">
        <p className="text-left my-3">
          <small>
            <i>
              * The chart provides an overview of document status changes over
              time within latest 12 months, helping to track how many documents
              are still pending, currently progressing, or already completed.
            </i>
          </small>
        </p>
      </div>
      <div className="h-[400px] w-[800px] inline-block">
        <Line data={chartData} options={options} />
      </div>
    </CardCustom>
  );
};

export default DocumentsOverviewChart;
