function StudentForm({ name, setName, age, setAge, marks, setMarks }) {
  const fields = [
    { id: "name", label: "Student name", type: "text", hint: "e.g. Tushar", value: name, set: setName },
    { id: "age", label: "Age", type: "number", hint: "e.g. 18", value: age, set: setAge },
    { id: "marks", label: "Marks", type: "number", hint: "e.g. 95", value: marks, set: setMarks },
  ];

  return (
    <div className="space-y-4">
      {fields.map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="mb-1.5 block text-sm font-semibold">
            {f.label}
          </label>
          <input
            id={f.id}
            type={f.type}
            placeholder={f.hint}
            value={f.value}
            onChange={(e) => f.set(e.target.value)}
            className="w-full rounded-[10px] border border-slate-200 bg-mist px-3.5 py-3 text-sm outline-none transition hover:border-brand/50 focus:border-brand focus:bg-white focus:ring-4 focus:ring-mint"
          />
        </div>
      ))}
    </div>
  );
}

export default StudentForm;