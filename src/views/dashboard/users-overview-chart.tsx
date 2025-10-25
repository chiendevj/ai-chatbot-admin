import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Pie } from "react-chartjs-2";
import { Colors } from "../../constants/color";
import type { TUsersCountInRole } from "../../api/role-api";
import { CardCustom, TagPageCustom } from "../../components/common";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

type UsersOverviewChartProps = {
  data: TUsersCountInRole[];
};

const BG_COLORS = [
  Colors.red[300],
  Colors.yellow[300],
  Colors.green[300],
  Colors.blue[300],
  Colors.indigo[300],
  Colors.purple[300],
  Colors.pink[300],
];

const BD_COLORS = [
  Colors.red[500],
  Colors.yellow[500],
  Colors.green[500],
  Colors.blue[500],
  Colors.indigo[500],
  Colors.purple[500],
  Colors.pink[500],
];

const UsersOverviewChart: React.FC<UsersOverviewChartProps> = ({ data }) => {
  const chartData = {
    labels: data.map((item) => item.role),
    datasets: [
      {
        data: data.map((item) => item.usersCount),
        backgroundColor: [
          ...BG_COLORS.slice(0, data.length - 1),
          Colors.gray[300],
        ],
        borderColor: [...BD_COLORS.slice(0, data.length - 1), Colors.gray[500]],
        borderWidth: 1.5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: false,
      },
      legend: {
        position: "top" as const,
        labels: {
          color: Colors.gray[700],
        },
      },
    },
  };

  return (
    <CardCustom className="p-4 h-full bg-white rounded-xl shadow-md text-center">
      <TagPageCustom title="Users Overview" />
      <div className="w-[400px] inline-block">
        <p className="text-left my-3">
          <small>
            <i>
              * This visualization provides an overview of the distribution of
              users across all system roles, helping to understand how many
              users are assigned to each responsibility.
            </i>
          </small>
        </p>
      </div>
      <div className="w-[350px] h-[350px] inline-block">
        <Pie data={chartData} options={options} />
      </div>
    </CardCustom>
  );
};

export default UsersOverviewChart;
