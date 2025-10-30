import type { Field } from "../types";

interface Props {
  fields: Field[];
}



const DynamicForm = ({ fields }: Props) => {
  
  return (
    <form className="space-y-4 mt-4">
      {fields.map((field) => (
        <div key={field.id} className="space-y-1">
          <label className="block font-medium">{field.label}</label>

          {field.type === "text" && (
            <input
              className="border-0 outline-none border-b border-stone-400 p-2 w-full "
              type="text"
            />
          )}
          {field.type === "number" && (
            <input className="border p-2 w-full rounded" type="number" />
          )}
          {field.type === "date" && (
            <input className="border p-2 w-full rounded" type="date" />
          )}
          {field.type === "dropdown" && (
            <select className="border p-2 w-full rounded">
              {field.options?.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          )}
        </div>
      ))}
    </form>
  );
};

export default DynamicForm;
