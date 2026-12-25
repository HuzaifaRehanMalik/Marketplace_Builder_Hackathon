export default function Quantity({ value, onChange }: { value: number; onChange: (qty: number) => void }) {
  return (
    <div className="flex items-center gap-2 border border-gray-300 px-2 py-1 rounded-md w-fit">
      <button type="button" aria-label="Decrease quantity" className="px-2 py-1 font-bold disabled:opacity-30" disabled={value <= 1} onClick={() => onChange(value - 1)}>-</button>
      <span className="font-semibold">{value}</span>
      <button type="button" aria-label="Increase quantity" className="px-2 py-1 font-bold disabled:opacity-30" disabled={value >= 99} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
