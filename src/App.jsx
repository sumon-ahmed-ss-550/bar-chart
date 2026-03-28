import { Bar, BarChart, Legend, Tooltip, XAxis, YAxis } from "recharts";
import "./App.css";

const students = [
  { id: 1, name: "Rahim", physics: 78, chemistry: 82, biology: 75 },
  { id: 2, name: "Karim", physics: 85, chemistry: 79, biology: 88 },
  { id: 3, name: "Sumon", physics: 67, chemistry: 72, biology: 70 },
  { id: 4, name: "Hasan", physics: 90, chemistry: 88, biology: 92 },
  { id: 5, name: "Jamal", physics: 74, chemistry: 69, biology: 73 },
  { id: 6, name: "Rafiq", physics: 81, chemistry: 76, biology: 80 },
  { id: 7, name: "Naim", physics: 69, chemistry: 65, biology: 68 },
  { id: 8, name: "Sakib", physics: 88, chemistry: 84, biology: 86 },
  { id: 9, name: "Tanvir", physics: 72, chemistry: 70, biology: 74 },
  { id: 10, name: "Rakib", physics: 79, chemistry: 75, biology: 78 },
  { id: 11, name: "Imran", physics: 83, chemistry: 80, biology: 82 },
  { id: 12, name: "Fahim", physics: 68, chemistry: 71, biology: 69 },
  { id: 13, name: "Arif", physics: 91, chemistry: 89, biology: 90 },
  { id: 14, name: "Shanto", physics: 76, chemistry: 73, biology: 77 },
  { id: 15, name: "Nadim", physics: 84, chemistry: 81, biology: 85 },
];

function App() {
  return (
    <>
      <BarChart width={1024} height={360} data={students}>
        <Bar dataKey={"physics"} fill="darkred"></Bar>
        <Bar dataKey={"chemistry"} fill="darkgreen"></Bar>
        {/* <Bar dataKey={"biology"} fill="yellow"></Bar> */}
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Tooltip></Tooltip>
        <Legend></Legend>
      </BarChart>
    </>
  );
}

export default App;
