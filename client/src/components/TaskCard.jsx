

import { Link } from "react-router-dom";

function TaskCard({ task, onUpdateStatus, onDeleteTask }) {

  return (

    <div>

      <Link to={`/task/${task._id}`}>

        <div>

          <h2>{task.title}</h2>

          <p>{task.description}</p>

          <strong>{task.status}</strong>

        </div>

      </Link>

      {/* Sélecteur de statut → déclenche PUT /api/tasks/:id */}
      <select
        value={task.status}
        onChange={(e) => onUpdateStatus(task._id, e.target.value)}
      >
        <option value="A faire">A faire</option>
        <option value="En cours">En cours</option>
        <option value="Termine">Termine</option>
      </select>

      <button onClick={() => onDeleteTask(task._id)}>
        Supprimer
      </button>

    </div>

  );
}

export default TaskCard;