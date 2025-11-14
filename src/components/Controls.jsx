import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const Controls = ({ columns, chartConfig, onConfigChange, onApplyFilters }) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({});

  const numericColumns = columns.filter((c) => c.type === 'numeric');
  const allColumns = columns;

  const chartTypes = ['line', 'bar', 'area', 'pie'];

  const handleApply = () => {
    const appliedFilters = Object.entries(filters)
      .filter(([_, filter]) => filter.min || filter.max || (filter.values && filter.values.length > 0))
      .map(([column, filter]) => ({
        column,
        min: filter.min ? Number(filter.min) : undefined,
        max: filter.max ? Number(filter.max) : undefined,
        values: filter.values,
      }));
    onApplyFilters(appliedFilters);
  };

  const updateFilter = (column, key, value) => {
    setFilters((prev) => ({
      ...prev,
      [column]: { ...prev[column], [key]: value },
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Chart Controls</h2>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Chart Type</label>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {chartTypes.map((type) => (
              <button
                key={type}
                onClick={() => onConfigChange({ ...chartConfig, type })}
                className={`flex-1 px-2 py-1.5 text-xs font-medium rounded transition-colors ${
                  chartConfig.type === type
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">X-Axis</label>
          <select
            value={chartConfig.xAxis}
            onChange={(e) => onConfigChange({ ...chartConfig, xAxis: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select column</option>
            {allColumns.map((col) => (
              <option key={col.name} value={col.name}>
                {col.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Y-Axis</label>
          <select
            value={chartConfig.yAxis}
            onChange={(e) => onConfigChange({ ...chartConfig, yAxis: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select column</option>
            {numericColumns.map((col) => (
              <option key={col.name} value={col.name}>
                {col.name}
              </option>
            ))}
          </select>
        </div>

        <div className="border-t pt-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center justify-between w-full text-xs font-medium text-gray-700 mb-2"
          >
            <span>Filters</span>
            {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {filtersOpen && (
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {numericColumns.slice(0, 2).map((col) => (
                <div key={col.name} className="text-xs">
                  <p className="font-medium text-gray-600 mb-1">{col.name}</p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters[col.name]?.min || ''}
                      onChange={(e) => updateFilter(col.name, 'min', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters[col.name]?.max || ''}
                      onChange={(e) => updateFilter(col.name, 'max', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleApply}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
};
