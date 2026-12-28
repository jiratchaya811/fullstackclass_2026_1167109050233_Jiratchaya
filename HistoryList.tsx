export interface HistoryItem {
  id: string;
  text: string;
}

interface HistoryListProps {
  items: HistoryItem[];
}

export default function HistoryList({ items }: HistoryListProps) {
  if (items.length === 0) {
    return <p>ยังไม่มีประวัติการคำนวณ</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}