import { useState } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { Controls } from './components/Controls';
import { ChartPanel } from './components/ChartPanel';
import { DataTabs } from './components/DataTabs';
import { applyFilters } from './utils/dataParser';
import { uploadFileToAPI } from './utils/api';

function App() {
  const [fileInfo, setFileInfo] = useState(null);
  const [rawData, setRawData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [chartConfig, setChartConfig] = useState({
    type: 'bar',
    xAxis: '',
    yAxis: '',
  });

  const handleFileSelect = async (file) => {
    setFileInfo({
      name: file.name,
      size: file.size,
      status: 'processing',
    });

    try {
      /** 🔥 CALL API UPLOAD */
      const response = await uploadFileToAPI(file);

      /** Convert columns API → FE format */
      const parsedColumns = response.columns.map((col) => ({
        name: col,
        type: isNaN(Number(response.previewRows[0][col])) ? 'categorical' : 'numeric',
      }));

      /** Data source from API */
      const data = response.previewRows;

      setRawData(data);
      setFilteredData(data);
      setColumns(parsedColumns);

      /** Auto select chart axes */
      setChartConfig({
        type: 'bar',
        xAxis: parsedColumns[0]?.name || '',
        yAxis:
          parsedColumns.find((c) => c.type === 'numeric')?.name ||
          parsedColumns[1]?.name ||
          '',
      });

      setFileInfo({
        name: file.name,
        size: file.size,
        status: 'ready',
      });
    } catch (error) {
      console.error('Upload failed:', error);
      setFileInfo({
        name: file.name,
        size: file.size,
        status: 'error',
      });
    }
  };

  const handleApplyFilters = (filters) => {
    if (filters.length === 0) {
      setFilteredData(rawData);
    } else {
      const filtered = applyFilters(rawData, filters);
      setFilteredData(filtered);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 overflow-hidden p-4">
        <div className="h-full grid grid-cols-2 gap-4 min-h-0">

          {/* LEFT */}
          <div className="flex flex-col gap-4 min-h-0">
            <FileUpload fileInfo={fileInfo} onFileSelect={handleFileSelect} />

            <div className="flex-1 min-h-0">
              <Controls
                columns={columns}
                chartConfig={chartConfig}
                onConfigChange={setChartConfig}
                onApplyFilters={handleApplyFilters}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4 min-h-0">
            <div className="flex-1 min-h-0">
              <ChartPanel data={filteredData} config={chartConfig} />
            </div>
            <div className="h-[40%] min-h-0">
              <DataTabs data={filteredData} columns={columns} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
