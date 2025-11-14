import { useState } from 'react';
import { calculateStats } from '../utils/dataParser';

export const DataTabs = ({ data, columns }) => {
  const [activeTab, setActiveTab] = useState('preview');

  const tabs = [
    { id: 'preview', label: 'Data Preview' },
    { id: 'stats', label: 'Quick Stats' },
    { id: 'insights', label: 'Insights' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {activeTab === 'preview' && <PreviewTab data={data} columns={columns} />}
        {activeTab === 'stats' && <StatsTab data={data} columns={columns} />}
        {activeTab === 'insights' && <InsightsTab data={data} columns={columns} />}
      </div>
    </div>
  );
};

const PreviewTab = ({ data, columns }) => {
  const displayData = data.slice(0, 10);

  if (data.length === 0) {
    return <p className="text-sm text-gray-500 text-center py-8">No data to display</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-gray-200">
            {columns.map((col) => (
              <th key={col.name} className="text-left font-semibold text-gray-700 py-2 px-2 whitespace-nowrap">
                {col.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayData.map((row, idx) => (
            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
              {columns.map((col) => (
                <td key={col.name} className="py-2 px-2 text-gray-600 whitespace-nowrap">
                  {String(row[col.name] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > 10 && (
        <p className="text-xs text-gray-400 text-center mt-2">
          Showing 10 of {data.length} rows
        </p>
      )}
    </div>
  );
};

const StatsTab = ({ data, columns }) => {
  const numericColumns = columns.filter((c) => c.type === 'numeric');

  if (numericColumns.length === 0) {
    return <p className="text-sm text-gray-500 text-center py-8">No numeric columns to analyze</p>;
  }

  return (
    <div className="space-y-3">
      {numericColumns.map((col) => {
        const stats = calculateStats(data, col.name);
        if (!stats) return null;

        return (
          <div key={col.name} className="border border-gray-200 rounded-lg p-3">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">{col.name}</h3>
            <div className="grid grid-cols-3 gap-2">
              <StatItem label="Count" value={stats.count} />
              <StatItem label="Min" value={stats.min} />
              <StatItem label="Max" value={stats.max} />
              <StatItem label="Mean" value={stats.mean} />
              <StatItem label="Median" value={stats.median} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const StatItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="text-sm font-semibold text-gray-800">{value.toLocaleString()}</p>
  </div>
);

const InsightsTab = ({ data, columns }) => {
  const insights = generateInsights(data, columns);

  return (
    <div className="space-y-2">
      {insights.map((insight, idx) => (
        <div key={idx} className="flex items-start gap-2 p-2 bg-blue-50 rounded-lg">
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
          <p className="text-xs text-gray-700">{insight}</p>
        </div>
      ))}
    </div>
  );
};

const generateInsights = (data, columns) => {
  const insights = [];

  insights.push(`Dataset contains ${data.length} records and ${columns.length} columns.`);

  const numericCols = columns.filter((c) => c.type === 'numeric');
  const categoricalCols = columns.filter((c) => c.type === 'categorical');

  if (numericCols.length > 0) {
    insights.push(`Found ${numericCols.length} numeric column${numericCols.length > 1 ? 's' : ''}: ${numericCols.map(c => c.name).join(', ')}.`);
  }

  if (categoricalCols.length > 0) {
    insights.push(`Found ${categoricalCols.length} categorical column${categoricalCols.length > 1 ? 's' : ''}: ${categoricalCols.map(c => c.name).join(', ')}.`);
  }

  numericCols.slice(0, 1).forEach((col) => {
    const stats = calculateStats(data, col.name);
    if (stats) {
      insights.push(`${col.name} ranges from ${stats.min} to ${stats.max} with an average of ${stats.mean}.`);
    }
  });

  return insights;
};
