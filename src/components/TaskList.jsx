// src/components/TaskList.jsx (Iterasi 3: Filter Status + Search Bar)
import { useState } from "react";

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchStatus =
      filter === "Aktif"
        ? !task.completed
        : filter === "Selesai"
          ? task.completed
          : true;

    const matchSearch = task.title.toLowerCase().includes(normalizedQuery);
    return matchStatus && matchSearch;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <div
        className="baris"
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <div className="baris">
          {["Semua", "Aktif", "Selesai"].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? "aktif" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "13px", color: "#4B5563" }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>

      <div className="baris" style={{ marginTop: "12px" }}>
        <input
          className="input"
          type="text"
          placeholder="Cari judul tugas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="tombol tombol-filter"
            onClick={() => setSearchQuery("")}
          >
            Reset
          </button>
        )}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">
          {normalizedQuery
            ? "Tidak ada tugas yang cocok dengan pencarian."
            : "Tidak ada tugas pada kategori ini."}
        </p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span
                className={`judul-tugas ${task.completed ? "selesai" : ""}`}
              >
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
