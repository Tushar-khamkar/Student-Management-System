import { useState } from "react";
import {
  GraduationCap, LayoutDashboard, Users, BookOpen, Search, Plus,
  RefreshCw, Pencil, Trash2, Menu, X, Trophy
} from "lucide-react";

import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
  getStudents,
  addStudent,
  updateStudent as updateStudentAPI,
  deleteStudent as deleteStudentAPI
} from "./services/StudentService";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [marks, setMarks] = useState("");

  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const clearForm = () => {
    setName("");
    setAge("");
    setMarks("");
    setStudent(null);
  };

  const createStudent = async () => {
    if (!name.trim() || !age || !marks) {
      setMessage("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      await addStudent({ id: 0, name, age: Number(age), marks: Number(marks) });
      await readStudent();
      clearForm();
      setMessage("Student added successfully!");
    } catch (error) {
      setMessage("Error adding student!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const readStudent = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data);
      return response.data;
    } catch (error) {
      setMessage("Error fetching students!");
      console.log(error);
      throw error;
    }
  };

  const updateStudent = async () => {
    if (!student) {
      setMessage("Select a student first!");
      return;
    }

    if (!name.trim() || !age || !marks) {
      setMessage("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      await updateStudentAPI(student.id, {
        id: student.id, name, age: Number(age), marks: Number(marks)
      });
      await readStudent();
      clearForm();
      setMessage("Student updated successfully!");
    } catch (error) {
      setMessage("Error updating student!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async () => {
    if (!student) {
      setMessage("Select a student first!");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      setLoading(true);
      await deleteStudentAPI(student.id);
      await readStudent();
      clearForm();
      setMessage("Student deleted successfully!");
    } catch (error) {
      setMessage("Error deleting student!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const selectStudent = (item) => {
    setStudent(item);
    setName(item.name);
    setAge(item.age);
    setMarks(item.marks);
    setMessage("Student selected for editing.");
  };

  const filteredStudents = students.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const averageMarks = students.length
    ? (students.reduce((total, item) => total + Number(item.marks), 0) / students.length).toFixed(2)
    : "0";

  const topScore = students.length ? Math.max(...students.map((s) => Number(s.marks))) : 0;

  const stats = [
    { label: "Total students", value: students.length, Icon: Users },
    { label: "Average marks", value: averageMarks, Icon: BookOpen },
    { label: "Highest marks", value: topScore, Icon: Trophy },
  ];

  const links = [
    { href: "#top", label: "Dashboard", Icon: LayoutDashboard },
    { href: "#records", label: "Students", Icon: Users },
    { href: "#overview", label: "Academic records", Icon: BookOpen },
  ];

  const messageStyle = message.startsWith("Error")
    ? "border-rose bg-red-50 text-rose"
    : message.includes("successfully")
    ? "border-brand bg-mint text-brand-dark"
    : "border-gold bg-amber-50 text-amber-800";

  return (
    <div id="top" className="min-h-screen text-ink">
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-pine p-5 text-white transition-transform duration-300 lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gold p-2.5 text-pine"><GraduationCap size={24} /></div>
          <div>
            <h2 className="text-lg font-extrabold">StudentHub</h2>
            <p className="text-xs text-white/60">Management system</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/75 transition-all hover:translate-x-1 hover:bg-white/10 hover:text-white"
            >
              <Icon size={18} /> {label}
            </a>
          ))}
        </nav>
      </aside>

      <main className="lg:ml-64">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 hover:bg-mint lg:hidden">
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
            <h1 className="text-xl font-extrabold">Dashboard</h1>
          </div>
          <span className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-brand-dark">Admin panel</span>
        </header>

        <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">
          <section id="overview" className="grid scroll-mt-24 gap-4 rounded-3xl bg-gradient-to-br from-pine to-brand p-6 text-white sm:grid-cols-3">
            <div className="sm:col-span-3">
              <h2 className="text-2xl font-extrabold">Welcome back!</h2>
              <p className="text-sm text-white/70">Manage and monitor your student records.</p>
            </div>
            {stats.map(({ label, value, Icon }) => (
              <div key={label} className="lift flex items-center justify-between rounded-2xl bg-white/10 p-5">
                <div>
                  <p className="text-sm text-white/70">{label}</p>
                  <p key={value} className="pop mt-1 text-3xl font-extrabold">{value}</p>
                </div>
                <Icon size={30} className="text-gold" />
              </div>
            ))}
          </section>

          <section className="grid items-start gap-6 xl:grid-cols-3">
            <div className={`card p-6 transition-shadow ${student ? "ring-2 ring-gold" : ""}`}>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                {student ? <Pencil size={19} className="text-gold" /> : <Plus size={19} className="text-brand" />}
                {student ? `Edit student #${student.id}` : "Add student"}
              </h3>

              <StudentForm {...{ name, setName, age, setAge, marks, setMarks }} />

              <div className="mt-6 grid grid-cols-2 gap-3">
                {student ? (
                  <>
                    <button onClick={updateStudent} disabled={loading} className="btn bg-gold text-ink">
                      <Pencil size={15} /> Update
                    </button>
                    <button onClick={deleteStudent} disabled={loading} className="btn bg-red-50 text-rose hover:bg-red-100">
                      <Trash2 size={15} /> Delete
                    </button>
                  </>
                ) : (
                  <button onClick={createStudent} disabled={loading} className="btn col-span-2 bg-brand text-white hover:bg-brand-dark">
                    <Plus size={16} /> Add student
                  </button>
                )}
                <button onClick={clearForm} className="btn col-span-2 border border-slate-200 text-slate-600 hover:bg-mist">
                  Clear form
                </button>
              </div>

              {message && (
                <p key={message} role="status" className={`pop mt-4 rounded-r-lg border-l-4 p-3 text-sm font-semibold ${messageStyle}`}>
                  {message}
                </p>
              )}
            </div>

            <div id="records" className="card scroll-mt-24 p-6 xl:col-span-2">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold">Student records</h3>
                <div className="flex flex-wrap gap-3">
                  <label className="flex items-center gap-2 rounded-[10px] border border-slate-200 bg-mist px-3 py-2 focus-within:border-brand focus-within:ring-4 focus-within:ring-mint">
                    <Search size={16} className="text-slate-400" />
                    <input
                      placeholder="Search by name"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-36 bg-transparent text-sm outline-none"
                    />
                  </label>
                  <button onClick={readStudent} disabled={loading} className="btn group bg-mint text-brand-dark">
                    <RefreshCw size={15} className="transition-transform duration-500 group-hover:rotate-180" />
                    Refresh
                  </button>
                </div>
              </div>

              <StudentDetails students={filteredStudents} onSelect={selectStudent} selectedId={student?.id} />
            </div>
          </section>
        </div>
      </main>

      {menuOpen && (
        <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-20 bg-black/40 lg:hidden" />
      )}
    </div>
  );
}

export default App;