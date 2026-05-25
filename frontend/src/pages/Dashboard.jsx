import { useEffect, useState } from "react";
import API from "../services/api";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
  try {
    await API.delete(`/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchTasks();

  } catch (error) {
    console.log(error);
  }
};

const markComplete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const taskToUpdate = tasks.find((task) => task._id === id);

    await API.put(
      `/tasks/${id}`,
      {
        title: taskToUpdate.title,
        description: taskToUpdate.description,
        status: "Completed",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTasks();

  } catch (error) {
    console.log(error.response?.data);
  }
};



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData({
        title: "",
        description: "",
      });

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div className="page-container">
    <div className="dashboard-header">
      <h1>Welcome {user?.name}</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>
            {tasks.filter((task) => task.status === "Completed").length}
          </h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>
            {tasks.filter((task) => task.status !== "Completed").length}
          </h2>
          <p>Pending</p>
        </div>
      </div>
    </div>

    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="description"
        placeholder="Task description"
        value={formData.description}
        onChange={handleChange}
      />

      <button type="submit">Add Task</button>
    </form>

    <div className="task-grid">
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={deleteTask}
            onComplete={markComplete}
          />
        ))
      )}
    </div>
  </div>
);
}

export default Dashboard;