
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TaskDetail() {

  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    // Requête GET vers le back-end pour récupérer la tâche par son _id
    fetch(`http://localhost:5000/api/tasks/${id}`)
      .then((response) => {

        if (!response.ok) {
          throw new Error("Tâche introuvable.");
        }

        return response.json();

      })
      .then((data) => {

        setTask(data);

      })
      .catch((err) => {

        setError(err.message);

      })
      .finally(() => {

        setLoading(false);

      });

  }, [id]);

  if (loading) return <h1>Chargement...</h1>;
  if (error)   return <h1>{error}</h1>;
  if (!task)   return <h1>Tâche introuvable</h1>;

  return (

    <div>

      <h1>{task.title}</h1>

      <p>{task.description}</p>

      <strong>{task.status}</strong>

    </div>

  );
}

export default TaskDetail;