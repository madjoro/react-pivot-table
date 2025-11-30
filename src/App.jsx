import { useRef, useState } from "react";
import { Spreadsheet, Worksheet, jspreadsheet } from "@jspreadsheet/react";
import Pivot from "./Pivot";

// Required CSS imports
import "jsuites/dist/jsuites.css";
import "jspreadsheet/dist/jspreadsheet.css";

// Set your JSS license key
jspreadsheet.setLicense(
  "OWMxNDMyMTE3OGQ2ODgyOTQ4YmRiNWViYjRkODAzNDllZTAwZGRhMDVjYmEwMDBhYjRiMjEyZDRjYWVkMGUxMDNiM2M0MzM1ZWZhMDY0Yjc4OTk3YmYwZDFlNDE1MzQ5ZmY0NGUyMmM5NWMzZjJhYjFiZDE2OWZjMTA2ZTE3NGYsZXlKamJHbGxiblJKWkNJNklpSXNJbTVoYldVaU9pSktjM0J5WldGa2MyaGxaWFFpTENKa1lYUmxJam94TnpZME5UY3lORGs1TENKa2IyMWhhVzRpT2xzaWFuTndjbVZoWkhOb1pXVjBMbU52YlNJc0ltTnZaR1Z6WVc1a1ltOTRMbWx2SWl3aWFuTm9aV3hzTG01bGRDSXNJbU56WWk1aGNIQWlMQ0p6ZEdGamEySnNhWFI2TG1sdklpd2lkMlZpWTI5dWRHRnBibVZ5TG1sdklpd2liRzlqWVd4b2IzTjBJbDBzSW5Cc1lXNGlPaUl6TkNJc0luTmpiM0JsSWpwYkluWTNJaXdpZGpnaUxDSjJPU0lzSW5ZeE1DSXNJbll4TVNJc0luWXhNaUlzSW1Ob1lYSjBjeUlzSW1admNtMXpJaXdpWm05eWJYVnNZU0lzSW5CaGNuTmxjaUlzSW5KbGJtUmxjaUlzSW1OdmJXMWxiblJ6SWl3aWFXMXdiM0owWlhJaUxDSmlZWElpTENKMllXeHBaR0YwYVc5dWN5SXNJbk5sWVhKamFDSXNJbkJ5YVc1MElpd2ljMmhsWlhSeklpd2lZMnhwWlc1MElpd2ljMlZ5ZG1WeUlpd2ljMmhoY0dWeklpd2labTl5YldGMElsMHNJbVJsYlc4aU9uUnlkV1Y5"
);

const generateSampleData = () => {
  const categories = ["Electronics", "Furniture", "Apparel", "Home Goods"];
  const regions = ["North", "South", "East", "West"];
  const years = [2023, 2024, 2025];

  const data = [];
  for (let i = 0; i < 35; i++) {
    const category = categories[i % categories.length];
    const region = regions[Math.floor(i / 5) % regions.length];
    const year = years[i % years.length];
    const sales = Math.floor(Math.random() * 1000) + 100;
    data.push([category, region, year, sales]);
  }
  return data;
};

const dataColumns = [
  { type: "text", title: "Category", width: 120 },
  { type: "text", title: "Region", width: 100 },
  { type: "numeric", title: "Year", width: 80, mask: "0" },
  { type: "numeric", title: "Sales", width: 100, mask: "0" },
];

const pivotColumns = [
  { type: "text", title: "Group 1", width: 150 },
  { type: "text", title: "Group 2", width: 150 },
  { type: "numeric", title: "Total Sum", width: 120, mask: "0" },
];

export default function App() {
  const spreadsheet = useRef();
  const [data] = useState(generateSampleData);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <Pivot
        spreadsheetRef={spreadsheet}
        dataColumns={dataColumns}
      />

      <Spreadsheet
        ref={spreadsheet}
        tabs={true}
        toolbar={true}>
        <Worksheet
          worksheetName="Data"
          data={data}
          columns={dataColumns}
        />
        <Worksheet
          worksheetName="Pivot"
          columns={pivotColumns}
          minDimensions={[3, 20]}
        />
      </Spreadsheet>
    </div>
  );
}
