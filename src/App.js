import { useEffect, useState } from 'react';
import DatasetTable from "./components/DatasetTable";
import './App.css';

function App() {
  const [datasets, setDatasets] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  useEffect(() => {
    fetch ("https://raw.githubusercontent.com/HDRUK/hackathon-entity-linkage/refs/heads/dev/fe-implement/app/data/all_datasets.json")
      .then((res) => res.json())
      .then((data) => {
        setDatasets(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data");
        setLoading(false);
      }
      );
  }, []);

  const filteredDatasets = datasets.filter((item) => {
    const summary = item.metadata?.summary || {};
    
    const title = summary.title?.toLowerCase() || "";
    const description = summary.description?.toLowerCase() || "";
    const category = summary.datasetType?.toLowerCase() || "";
  
    const search = searchTerm.toLowerCase();
  
    return (
      title.includes(search) ||
      description.includes(search) ||
      category.includes(search)
    );
  });
 
  return (
    <div className="app-container">
  
      <div className="header">
        <h1 className="app-title">HDR DATASET LIST</h1>
  
        <input
          type="text"
          placeholder="Search datasets..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
  
      { /* ERROR MESSAGE */}
      {error && <p className="error">{error}</p>}
  
      {/* LOADING STATE */}
      {loading ? (
        <p className="loading">Loading datasets...</p>
      ) : filteredDatasets.length === 0 ? (
        <p className="no-results">No datasets found</p>
      ) : (
        <DatasetTable datasets={filteredDatasets} />
      )}
  
    </div>
  );
}

export default App;
