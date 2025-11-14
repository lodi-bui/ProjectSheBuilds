import * as XLSX from 'xlsx';
import Papa from 'papaparse';

export const parseFile = (file) => {
  return new Promise((resolve, reject) => {
    const fileType = file.name.split('.').pop()?.toLowerCase();

    if (fileType === 'csv') {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          const data = results.data;
          const columns = inferColumns(data);
          resolve({ data, columns });
        },
        error: (error) => reject(error),
      });
    } else if (fileType === 'xlsx' || fileType === 'xls') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          const columns = inferColumns(jsonData);
          resolve({ data: jsonData, columns });
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsBinaryString(file);
    } else {
      reject(new Error('Unsupported file type'));
    }
  });
};

const inferColumns = (data) => {
  if (data.length === 0) return [];

  const firstRow = data[0];
  const columns = [];

  Object.keys(firstRow).forEach((key) => {
    const values = data.map((row) => row[key]);
    const type = inferColumnType(values);
    columns.push({
      name: key,
      type,
      values,
    });
  });

  return columns;
};

const inferColumnType = (values) => {
  const numericCount = values.filter((v) => typeof v === 'number' && !isNaN(v)).length;
  const ratio = numericCount / values.length;

  if (ratio > 0.8) return 'numeric';

  const dateCount = values.filter((v) => {
    if (typeof v === 'string') {
      const date = new Date(v);
      return !isNaN(date.getTime());
    }
    return false;
  }).length;

  if (dateCount / values.length > 0.8) return 'date';

  return 'categorical';
};

export const applyFilters = (data, filters) => {
  return data.filter((row) => {
    return filters.every((filter) => {
      const value = row[filter.column];

      if (filter.min !== undefined || filter.max !== undefined) {
        const numValue = Number(value);
        if (filter.min !== undefined && numValue < filter.min) return false;
        if (filter.max !== undefined && numValue > filter.max) return false;
      }

      if (filter.values && filter.values.length > 0) {
        return filter.values.includes(String(value));
      }

      return true;
    });
  });
};

export const calculateStats = (data, column) => {
  const values = data.map((row) => Number(row[column])).filter((v) => !isNaN(v));

  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((acc, val) => acc + val, 0);
  const mean = sum / values.length;

  return {
    count: values.length,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    mean: Number(mean.toFixed(2)),
    median: sorted[Math.floor(sorted.length / 2)],
  };
};
