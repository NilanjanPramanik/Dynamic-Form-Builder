import type { Field } from "../types";
import { closestCorners, DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Filed from "./Filed";

interface Props {
  fields: Field[];
  setFields: React.Dispatch<React.SetStateAction<Field[]>>;
  // onDelete: (id: string) => void;
}

const FieldPreview = ({ fields, setFields }: Props) => {
  if (!fields.length)
    return <p className="text-gray-500">No fields added yet.</p>;

  const getFiledPos = (id: string, items: Field[]) => {
    return items.findIndex((i) => i.id === id);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id === over.id) return;

    setFields((items: Field[]) => {
      const oldIndex = getFiledPos(active.id, items);
      const newIndex = getFiledPos(over.id, items);
      const newItems = [...items];
      const [movedItem] = newItems.splice(oldIndex, 1);
      newItems.splice(newIndex, 0, movedItem);
      return newItems;
    });
  };

  const handleDelete = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };


  return (
    <div className="space-y-3">
      <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
        <SortableContext items={fields} strategy={verticalListSortingStrategy}>
          {fields.map((field: Field) => (
            <Filed key={field.id} field={field} onDelete={handleDelete} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default FieldPreview;
