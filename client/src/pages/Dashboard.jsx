
import { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  // GET /api/tasks — Chargement des tâches au montage du composant
  useEffect(() => {

    fetch("http://localhost:5000/api/tasks")
      .then((response) => response.json())
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.error(error);
      });

  }, []);

  // POST /api/tasks — Ajout d'une tâche
  // La tâche est ajoutée dans l'état UNIQUEMENT si le serveur répond 201
  async function handleAddTask(nouvelleTache) {

    try {

      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nouvelleTache)
      });

      if (response.status === 201) {

        const taskSauvegardee = await response.json();

        setTasks((prevTasks) => [...prevTasks, taskSauvegardee]);

      }

    } catch (error) {

      console.error(error);

    }
  }

  // PUT /api/tasks/:id — Mise à jour du statut d'une tâche
  async function handleUpdateStatus(id, nouveauStatut) {

    try {

      const response = await fetch(
        `http://localhost:5000/api/tasks/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status: nouveauStatut })
        }
      );

      if (response.ok) {

        const taskMiseAJour = await response.json();

        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === id ? taskMiseAJour : task
          )
        );

      }

    } catch (error) {

      console.error(error);

    }
  }

  // DELETE /api/tasks/:id — Suppression d'une tâche
  async function handleDeleteTask(id) {

    try {

      const response = await fetch(
        `http://localhost:5000/api/tasks/${id}`,
        { method: "DELETE" }
      );

      if (response.ok) {

        setTasks(tasks.filter((task) => task._id !== id));

      }

    } catch (error) {

      console.error(error);

    }
  }

  return (

    <div>

      <h1>TaskFlow</h1>

      <TaskForm onAddTask={handleAddTask} />

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onUpdateStatus={handleUpdateStatus}
          onDeleteTask={handleDeleteTask}
        />
      ))}

    </div>

  );
}

export default Dashboard;