import { useState } from "react";
import HistoryList, { type HistoryItem } from "./HistoryList";

export default function App() {
  const [num1, setNum1] = useState("");
  const [operator, setOperator] = useState("+");
  const [num2, setNum2] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    const op = operator.trim();

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setError("กรุณากรอกตัวเลขให้ครบทั้ง 2 ช่อง");
      return;
    }

    let result: number;
    switch (op) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        if (b === 0) {
          setError("ไม่สามารถหารด้วย 0 ได้");
          return;
        }
        result = a / b;
        break;
      default:
        setError("Operator ต้องเป็น +, -, *, หรือ / เท่านั้น");
        return;
    }

    setError("");
    const entry: HistoryItem = {
      id: crypto.randomUUID(),
      text: `${a} ${op} ${b} = ${result}`,
    };
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h2>เครื่องคิดเลข</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          placeholder="ตัวแปรที่ 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="text"
          placeholder="+, -, *, /"
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          style={{ width: 80, textAlign: "center" }}
        />
        <input
          type="text"
          placeholder="ตัวแปรที่ 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <button type="button" onClick={handleCalculate}>
          คำนวณ
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <h3>ประวัติการคำนวณ</h3>
      <HistoryList items={history} />
    </main>
  );
}