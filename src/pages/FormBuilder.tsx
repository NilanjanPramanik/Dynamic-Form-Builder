import { useState } from "react";
import FieldCreator from "../components/FieldCreator";
import DynamicForm from "../components/DynamicForm";
import type { Field } from "../types";
import FieldPreview from "../components/FieldPreview";
import { db } from "../config/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useLoading } from "../hooks/useLoading";
import { ClipLoader } from "react-spinners";

const FormBuilder = () => {
  const { isLoading, startLoading, stopLoading } = useLoading();

  const [fields, setFields] = useState<Field[]>([]);
  const [formName, setFormName] = useState("");

  const handleAddField = (field: Field) => {
    setFields((prev) => [...prev, field]);
  };

  const handleSaveForm = async () => {
    if (fields.length === 0) {
      alert("Add at least one field before saving the form.");
      return;
    }

    startLoading();

    try {
      // Filter out incomplete or undefined fields
      const cleanedFields = fields.map((f) => ({
        label: f.label || "",
        type: f.type || "text",
        options: f.options || [],
      }));

      const payload = {
        formName: formName || "Untitled Form",
        fields: cleanedFields,
        createdAt: new Date().toISOString(),
      };

      // Validate for undefined
      Object.entries(payload).forEach(([key, value]) => {
        if (value === undefined) throw new Error(`Field "${key}" is undefined`);
      });

      await addDoc(collection(db, "forms"), payload);
      alert("Form saved successfully!");
      
      setFormName("");
      setFields([]);
    } catch (error: any) {
      console.error("Error saving form:", error);
      alert("Error saving form: " + error.message);
    } finally {
      stopLoading();
    }
  };


  return (
    <div className="max-w-3xl mx-auto my-10 space-y-6">
      <h1 className="text-2xl font-bold text-center">Dynamic Form Builder</h1>

      <input
        className="p-2 w-full outline-none border-0 border-b border-stone-400"
        placeholder="Enter Form Name"
        value={formName}
        onChange={(e) => setFormName(e.target.value)}
      />

      <FieldCreator onAddField={handleAddField} />

      <div className="border border-stone-200 rounded-xl p-4 bg-gray-50">
        <h2 className="text-lg font-semibold mb-2">Preview Fields</h2>
        <FieldPreview fields={fields} setFields={setFields} />
      </div>

      <div className="border border-stone-200 rounded-xl p-4 bg-gray-50">
        <h2 className="text-lg font-semibold mb-2">Live Form Preview</h2>
        <DynamicForm fields={fields} />
      </div>

      <button
        className="bg-purple-600 w-full flex items-center justify-center text-white px-4 py-2 rounded cursor-pointer"
        onClick={handleSaveForm}
        disabled={isLoading}
      >
        {!isLoading ? (
          <p>Save Form</p>
        ) : (
          <ClipLoader
            color={"#ffffff"}
            loading={isLoading}
            // cssOverride={override}
            size={24}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        )}
      </button>
    </div>
  );
};

export default FormBuilder;
