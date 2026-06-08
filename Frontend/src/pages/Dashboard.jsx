import {
  useEffect,
  useState
} from "react";

import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription
  ] = useState("");

  const loadTasks =
    async () => {
      const res =
        await API.get("/tasks");

      setTasks(
        res.data.data
      );
    };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask =
    async (e) => {
      e.preventDefault();

      await API.post(
        "/tasks",
        {
          title,
          description
        }
      );

      setTitle("");
      setDescription("");

      loadTasks();
    };

  const deleteTask =
    async (id) => {
      try {
        await API.delete(
          `/tasks/${id}`
        );

        loadTasks();
      } catch {
        alert(
          "Admin Only Delete"
        );
      }
    };

  const logout = () => {
    localStorage.clear();

    window.location.href =
      "/";
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <button
        onClick={logout}
      >
        Logout
      </button>

      <hr />

      <form
        onSubmit={createTask}
      >
        <input
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button>
          Add Task
        </button>
      </form>

      <hr />

      <h3>My Tasks</h3>

      {tasks.map((task) => (
        <div
          key={task._id}
          style={{
            border:
              "1px solid black",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h4>
            {task.title}
          </h4>

          <p>
            {
              task.description
            }
          </p>

          <p>
            Status:
            {" "}
            {task.status}
          </p>

          <button
            onClick={() =>
              deleteTask(
                task._id
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;