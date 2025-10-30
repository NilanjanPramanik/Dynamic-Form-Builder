import { useState } from "react";
import type { Field } from "../types";

interface Props {
  onAddField: (field: Field) => void;
}

const FieldCreator = ({ onAddField }: Props) => {
  const [label, setLabel] = useState("");
  const [type, setType] = useState<"text" | "number" | "date" | "dropdown">(
    "text"
  );
  const [options, setOptions] = useState("");

  const handleAdd = () => {
    if (!label.trim()) return alert("Please add a label");
    const newField: Field = {
      id: crypto.randomUUID(),
      label,
      type,
      options:
        type === "dropdown"
          ? options.split(",").map((o) => o.trim())
          : undefined,
    };
    onAddField(newField);
    setLabel("");
    setOptions("");
  };

  return (
    <div className="p-4 border border-stone-200 rounded-xl space-y-3 bg-gray-50">
      <input
        className="border-0 border-b border-stone-400 p-2 w-full outline-none"
        placeholder="Field Label"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />

      <select
        className="border-0 outline-none border-b border-stone-400 p-2 w-full"
        value={type}
        onChange={(e) => setType(e.target.value as any)}
      >
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="date">Date</option>
        <option value="dropdown">Dropdown</option>
      </select>

      {type === "dropdown" && (
        <input
          className="border-0 outline-none border-b border-stone-400 p-2 w-full"
          placeholder="Comma separated options (e.g. Red, Green, Blue)"
          value={options}
          onChange={(e) => setOptions(e.target.value)}
        />
      )}

      <button
        className="bg-blue-500 flex items-center justify-between gap-2 cursor-pointer text-white p-2 rounded mt-2"
        onClick={handleAdd}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        <p>Add Field</p>
      </button>
    </div>
  );
};

export default FieldCreator;
