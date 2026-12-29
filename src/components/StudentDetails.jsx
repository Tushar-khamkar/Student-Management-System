import { Pencil, UserRoundSearch } from "lucide-react";

function StudentDetails({ students, onSelect, selectedId }) {
  if (students.length === 0) {
    return (
      <div className="pop flex flex-col items-center gap-2 py-14 text-center text-slate-500">
        <UserRoundSearch size={36} className="text-brand" />
        <p className="font-semibold text-ink">No student records found</p>
        <p className="text-sm">Press Refresh, change your search, or add a student.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-mist text-slate-500">
          <tr>
            {["ID", "Name", "Age", "Marks", "Action"].map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((item, i) => (
            <tr
              key={item.id}
              style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
              className={`pop border-b border-slate-100 transition-colors hover:bg-mint/60 ${
                selectedId === item.id ? "bg-mint" : ""
              }`}
            >
              <td className="px-4 py-3 text-slate-500">{item.id}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3 font-semibold">
                  <span className="grid size-9 place-items-center rounded-full bg-pine text-sm text-white">
                    {item.name.charAt(0).toUpperCase()}
                  </span>
                  {item.name}
                </div>
              </td>
              <td className="px-4 py-3">{item.age}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 font-bold">{item.marks}</span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`bar h-full rounded-full ${item.marks >= 75 ? "bg-brand" : item.marks >= 40 ? "bg-gold" : "bg-rose"}`}
                      style={{ width: `${Math.max(0, Math.min(item.marks, 100))}%` }}
                    />
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => onSelect(item)}
                  className="flex items-center gap-1.5 rounded-lg border border-brand/30 px-3 py-1.5 font-semibold text-brand transition hover:bg-brand hover:text-white"
                >
                  <Pencil size={14} /> Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDetails;