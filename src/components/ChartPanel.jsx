import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const ChartPanel = ({ data, config }) => {
  if (!config.xAxis || !config.yAxis || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">
            Upload data and select axes to view chart
          </p>
        </div>
      </div>
    );
  }

  const chartData = prepareChartData(data, config);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 650, easing: "easeOutQuad" },

    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: 10,
          padding: 10,
          font: { size: 12, family: "Inter, sans-serif" },
          color: "#334155", // slate-700
        },
      },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.9)", // slate-900
        cornerRadius: 6,
        padding: 10,
        borderColor: "rgba(148,163,184,0.4)", // slate-400
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#e2e8f0",
        displayColors: false,
      },
    },

    scales:
      config.type !== "pie"
        ? {
            x: {
              ticks: { font: { size: 11 }, color: "#64748b" },
              grid: { color: "rgba(226,232,240,0.4)" },
            },
            y: {
              ticks: { font: { size: 11 }, color: "#64748b" },
              grid: { color: "rgba(203,213,225,0.45)" },
              beginAtZero: true,
            },
          }
        : undefined,

    elements: {
      line: { borderWidth: 2.2, tension: 0.35 },
      point: { radius: 3.5, hoverRadius: 5 },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">
          {config.yAxis} vs {config.xAxis}
        </h2>
        <span className="text-xs text-gray-500">{data.length} records</span>
      </div>

      <div style={{ height: "calc(100% - 32px)" }}>
        {config.type === "line" && <Line data={chartData} options={options} />}
        {config.type === "bar" && <Bar data={chartData} options={options} />}
        {config.type === "area" && (
          <Line
            data={chartData}
            options={{
              ...options,
              elements: {
                ...options.elements,
                line: { ...options.elements.line, fill: true },
              },
            }}
          />
        )}
        {config.type === "pie" && <Pie data={chartData} options={options} />}
      </div>
    </div>
  );
};

const prepareChartData = (data, config) => {
  const isBar = config.type === "bar";
  const isArea = config.type === "area";

  // Pie
  if (config.type === "pie") {
    const aggregated = data.reduce((acc, row) => {
      const key = String(row[config.xAxis]);
      const value = Number(row[config.yAxis]) || 0;
      acc[key] = (acc[key] || 0) + value;
      return acc;
    }, {});

    return {
      labels: Object.keys(aggregated),
      datasets: [
        {
          label: config.yAxis,
          data: Object.values(aggregated),
          backgroundColor: [
            "#93c5fd",
            "#86efac",
            "#fdba74",
            "#f9a8d4",
            "#c4b5fd",
          ],
          borderColor: "#fff",
          borderWidth: 1,
          hoverOffset: 6,
        },
      ],
    };
  }

  const labels = data.map((row) => String(row[config.xAxis]));
  const values = data.map((row) => Number(row[config.yAxis]) || 0);

  const makeLineGradient = (context) => {
    const { ctx, chartArea } = context.chart;
    if (!chartArea) return "rgba(37,99,235,0.15)";

    const gradient = ctx.createLinearGradient(
      0,
      chartArea.top,
      0,
      chartArea.bottom
    );
    gradient.addColorStop(0, "rgba(37,99,235,0.25)");
    gradient.addColorStop(1, "rgba(37,99,235,0.02)");
    return gradient;
  };

  const makeBarGradient = (context) => {
    const { ctx, chartArea } = context.chart;
    if (!chartArea) return "rgba(37,99,235,0.85)";

    const gradient = ctx.createLinearGradient(
      0,
      chartArea.bottom,
      0,
      chartArea.top
    );
    gradient.addColorStop(0, "rgba(59,130,246,0.25)");
    gradient.addColorStop(1, "rgba(37,99,235,0.85)");
    return gradient;
  };

  return {
    labels,
    datasets: [
      {
        label: config.yAxis,
        data: values,

        clip: 12,
        spanGaps: false,
        cubicInterpolationMode: "monotone",
        borderCapStyle: "round",

        borderRadius: isBar
          ? {
              topLeft: 10,
              topRight: 10,
              bottomLeft: 0,
              bottomRight: 0,
            }
          : 0,
        borderSkipped: isBar ? false : "start",

        backgroundColor: isBar ? makeBarGradient : makeLineGradient,
        borderColor: isBar ? "rgba(59,130,246,0.9)" : "#2563eb",
        borderWidth: isBar ? 1.8 : 2.2,
        tension: 0.35,

        fill: isArea,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#ffffff",
        pointHoverBackgroundColor: "#ffffff",
        pointHoverBorderColor: "#2563eb",
      },
    ],
  };
};
