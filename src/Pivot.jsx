import { useState, useEffect } from "react";

const generatePivot = (data, groupCols, aggColIndex) => {
  if (!data || data.length < 1) return [];

  const group1Idx = groupCols[0];
  const group2Idx = groupCols[1];
  const primaryGroups = {};

  data.forEach((row) => {
    const primaryKey = row[group1Idx];
    const secondaryKey = row[group2Idx];
    const value = parseFloat(row[aggColIndex]) || 0;

    if (!primaryGroups[primaryKey]) {
      primaryGroups[primaryKey] = { subtotal: 0, secondaryGroups: {} };
    }
    if (!primaryGroups[primaryKey].secondaryGroups[secondaryKey]) {
      primaryGroups[primaryKey].secondaryGroups[secondaryKey] = 0;
    }

    primaryGroups[primaryKey].secondaryGroups[secondaryKey] += value;
    primaryGroups[primaryKey].subtotal += value;
  });

  const output = [];
  let grandTotal = 0;

  Object.entries(primaryGroups).forEach(([primaryKey, groupData]) => {
    Object.entries(groupData.secondaryGroups).forEach(
      ([secondaryKey, total]) => {
        output.push([primaryKey, secondaryKey, total]);
      }
    );

    output.push([`${primaryKey} Subtotal`, "", groupData.subtotal]);
    output.push(["", "", ""]);

    grandTotal += groupData.subtotal;
  });

  output.push(["Grand Total", "", grandTotal]);
  return output;
};

export default function PivotManager({ spreadsheetRef, dataColumns }) {
  const columnOptions = dataColumns.map((col, index) => ({
    label: col.title,
    index: index,
  }));
  const [groupIndices, setGroupIndices] = useState([0, 1]);
  const aggIndex = 3;

  const handleRefresh = () => {
    if (
      !spreadsheetRef.current ||
      !spreadsheetRef.current[0] ||
      !spreadsheetRef.current[1]
    ) {
      console.error("Spreadsheet not ready.");
      return;
    }

    const sheetData = spreadsheetRef.current[0];
    const sheetPivot = spreadsheetRef.current[1];
    const currentSourceData = sheetData.getData();
    const newPivot = generatePivot(currentSourceData, groupIndices, aggIndex);

    sheetPivot.setData(newPivot);
    const lastRow = newPivot.length;
    const totalFormula = `=SUM(C1:C${lastRow - 1})`;

    sheetPivot.setValue(`C${lastRow}`, totalFormula);
    sheetPivot.setStyle(`A${lastRow}`, "font-weight", "bold");
    sheetPivot.setStyle(`C${lastRow}`, "font-weight", "bold");
  };

  // enable enough time for pivot data to load
  useEffect(() => {
    const timer = setTimeout(handleRefresh, 100);
    return () => clearTimeout(timer);
  }, [groupIndices]);

  const handleGroupChange = (e, index) => {
    const newIndices = [...groupIndices];
    newIndices[index] = parseInt(e.target.value);
    setGroupIndices(newIndices);
  };

  return (
    <div
      style={{
        marginBottom: "15px",
        padding: "10px",
        background: "#f4f4f4",
        display: "flex",
        gap: "15px",
        alignItems: "center",
      }}>
      <label>
        <strong>Pivot Controls:</strong>
      </label>

      <div>
        <label>Group By 1: </label>
        <select
          value={groupIndices[0]}
          onChange={(e) => handleGroupChange(e, 0)}>
          {columnOptions.map((c) => (
            <option
              key={c.index}
              value={c.index}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Group By 2: </label>
        <select
          value={groupIndices[1]}
          onChange={(e) => handleGroupChange(e, 1)}>
          {columnOptions.map((c) => (
            <option
              key={c.index}
              value={c.index}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleRefresh}
        style={{ padding: "5px 15px" }}>
        Refresh Pivot
      </button>
    </div>
  );
}
