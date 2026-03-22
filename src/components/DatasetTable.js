import { useState } from "react";
function DatasetTable({datasets}) {
  const [expandedRows, setExpandedRows] = useState({});
  const toggleRow = (index) => {
    setExpandedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
    if (!datasets || datasets.length === 0) {
        return <p>Loading...</p>;
      }
    return (

      
        <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Access Rights</th>
                </tr>
            </thead>

            <tbody>
                {datasets.map((item, index) => {
  const summary = item.metadata?.summary || {};
  const access = item.metadata?.accessibility?.access || {};

  return (
    <tr key={index}>
      <td>{summary.title || "N/A"}</td>

      <td>
  {summary.description ? (
    <>
      {expandedRows[index]
        ? summary.description
        : summary.description.substring(0, 120) + "..."}

      <br />

      <span
        onClick={() => toggleRow(index)}
        className="read-more"
      >
        {expandedRows[index] ? "Show Less" : "Read More"}
      </span>
    </>
  ) : (
    "N/A"
  )}
</td>

      <td>
        {summary.datasetType 
           ? summary.datasetType.replace(/;,;/g, ", ")
           : "N/A"}
      </td>

      <td>
        {access.accessRights ? (
          <a href={access.accessRights} target="_blank" rel="noreferrer">
            View
          </a>
        ) : (
          "N/A"
        )}
      </td>
    </tr>
  );
})}
            </tbody>
        </table>
    );
}

export default DatasetTable;