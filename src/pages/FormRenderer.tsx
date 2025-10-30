import React, { useEffect, useState } from "react";
import type { Form } from "../types";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

const FormRenderer = () => {
  const [forms, setForms] = useState<Form[]>([]);
  const [selectedForm, setSelectedForm] = useState<Form | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const snapshot = await getDocs(collection(db, "forms"));
        const loadedForms: Form[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Form[];
        setForms(loadedForms);
      } catch (err) {
        console.error("Error fetching forms:", err);
      }
    };
    fetchForms();
  }, []);

  const handleChange = (id: string, value: any) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedForm) return;

    const submissionDetails = {
      formId: selectedForm.id,
      formName: selectedForm.formName,
      submittedAt: new Date().toISOString(),
      responses: selectedForm.fields.map((field) => ({
        label: field.label,
        type: field.type,
        value: formData[field.id] ?? "",
      })),
    };

    console.log("✅ Form Submission Details:");
    console.log(JSON.stringify(submissionDetails, null, 2));

    alert(
      `Form "${selectedForm.formName}" submitted! Check console for details.`
    );
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Form Response</h1>

      {/* Dropdown to choose form */}
      <select
        className="border border-stone-200 outline-none bg-white rounded-lg p-3 w-full mb-6"
        onChange={(e) =>
          setSelectedForm(forms.find((f) => f.id === e.target.value) || null)
        }
      >
        <option value="">Select a Form</option>
        {forms.map((form) => (
          <option key={form.id} value={form.id}>
            {form.formName}
          </option>
        ))}
      </select>

      {selectedForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-stone-200 rounded-xl p-4 bg-white shadow"
        >
          <h2 className="text-lg font-semibold">{selectedForm.formName}</h2>

          {selectedForm.fields.map((field) => (
            <div key={field.id} className="space-y-1">
              <label className="block font-medium">{field.label}</label>

              {field.type === "text" && (
                <input
                  type="text"
                  className="border p-2 w-full border-stone-200 rounded outline-none"
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
              )}
              {field.type === "number" && (
                <input
                  type="number"
                  className="border p-2 w-full border-stone-200 rounded outline-none"
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
              )}
              {field.type === "date" && (
                <input
                  type="date"
                  className="border p-2 w-full border-stone-200 rounded outline-none"
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
              )}
              {field.type === "dropdown" && (
                <select
                  className="border p-2 w-full rounded outline-none border-stone-200"
                  onChange={(e) => handleChange(field.id, e.target.value)}
                >
                  <option value="">Select...</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="bg-green-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default FormRenderer;
