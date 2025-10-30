import { TrashIcon, Bars3Icon } from "@heroicons/react/24/solid";
import type { Field } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  field: Field;
  onDelete: (id: string) => void;
}

const Filed = ({ field, onDelete }: Props) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: field.id,
    });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex justify-between items-center border border-stone-200 rounded-lg py-2 px-3 bg-white shadow-sm cursor-default relative"
    >
      <div className="flex items-center gap-2">
        <div
          {...attributes}
          {...listeners}
          className="cursor-move text-gray-500 hover:text-gray-700 px-3 h-full w-full"
        >
          <Bars3Icon className="w-7 h-7" />
        </div>

        <div className="flex flex-col space-y-1">
          <div className="flex flex-col items-start justify-between">
            <p className="font-semibold">{field.label}</p>
            <p className="text-sm text-gray-600">{field.type}</p>
          </div>

          {field.type === "dropdown" && field.options && (
            <p className="text-xs text-gray-500 truncate">
              Options: {field.options.join(", ")}
            </p>
          )}
        </div>
      </div>

      <button
        className="text-red-500 hover:text-red-700 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(field.id);
        }}
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Filed;
