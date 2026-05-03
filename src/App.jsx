import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("hospital-tasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [
      {
        id: 1,
        patientName: "Budi Santoso",
        action: "Ganti Cairan Infus",
        room: "ICU-01",
        isCompleted: false,
        priority: "Tinggi",
      },
      {
        id: 2,
        patientName: "Siti Aminah",
        action: "Pengecekan Tensi Rutin",
        room: "Mawar-105",
        isCompleted: true,
        priority: "Rendah",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("hospital-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [newTask, setNewTask] = useState({
    patientName: "",
    action: "",
    room: "",
    priority: "Rendah",
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.patientName || !newTask.action) return;

    setTasks([...tasks, { ...newTask, id: Date.now(), isCompleted: false }]);
    setNewTask({ patientName: "", action: "", room: "", priority: "Rendah" });
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10 border-b border-gray-200 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-blue-600 tracking-wide">
              Sistem Monitor Medis
            </h1>
          </div>
          <p className="text-gray-500 font-mono text-sm">
            Dashboard Shift Perawat Jaga
          </p>
        </header>

        {/* Form Tambah Jadwal */}
        <form
          onSubmit={handleAddTask}
          className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm mb-10"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Input Tindakan Baru
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Nama Pasien"
              className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-900 placeholder-gray-400 transition-all"
              value={newTask.patientName}
              onChange={(e) =>
                setNewTask({ ...newTask, patientName: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Tindakan Medis"
              className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-900 placeholder-gray-400 transition-all"
              value={newTask.action}
              onChange={(e) =>
                setNewTask({ ...newTask, action: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Ruangan"
              className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-900 placeholder-gray-400 transition-all"
              value={newTask.room}
              onChange={(e) => setNewTask({ ...newTask, room: e.target.value })}
            />
            <select
              className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-900 transition-all"
              value={newTask.priority}
              onChange={(e) =>
                setNewTask({ ...newTask, priority: e.target.value })
              }
            >
              <option value="Rendah">Prioritas Rendah</option>
              <option value="Tinggi">Prioritas Tinggi ⚠️</option>
            </select>
          </div>
          <button
            type="submit"
            className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md shadow-blue-500/20"
          >
            Tambahkan ke Antrean
          </button>
        </form>

        {/* Daftar Tugas */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-600 mb-4">
            Daftar Antrean Tindakan
          </h2>

          {tasks.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-gray-300 rounded-2xl text-gray-500 bg-white">
              Tidak ada jadwal medis saat ini.
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`group flex flex-col md:flex-row justify-between items-start md:items-center p-5 rounded-xl border transition-all duration-300 ${
                  task.isCompleted
                    ? "bg-gray-50 border-gray-200 opacity-60"
                    : "bg-white border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3
                      className={`text-lg font-bold ${task.isCompleted ? "text-gray-400 line-through" : "text-gray-900"}`}
                    >
                      {task.patientName}
                    </h3>
                    <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
                      Kamar: {task.room}
                    </span>
                    {task.priority === "Tinggi" && !task.isCompleted && (
                      <span className="text-xs font-bold bg-red-50 text-red-600 px-2 py-1 rounded-md border border-red-200 animate-pulse">
                        URGENT
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm ${task.isCompleted ? "text-gray-500 line-through" : "text-gray-600"}`}
                  >
                    <span className="text-blue-600 font-semibold mr-1">
                      Tindakan:
                    </span>
                    {task.action}
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                      task.isCompleted
                        ? "bg-gray-200 hover:bg-gray-300 text-gray-700"
                        : "bg-green-50 hover:bg-green-100 text-green-700 border border-green-200"
                    }`}
                  >
                    {task.isCompleted ? "Batalkan" : "Tandai Selesai"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-2 rounded-lg font-medium text-sm bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 transition-colors"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
