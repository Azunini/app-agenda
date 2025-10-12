import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";
import "../card-style.css"; // reutilizamos estilos de las tarjetas
import { useAuth } from "../context/AuthContext"; // para obtener el usuario logueado

// Este componente muestra todas las tareas guardadas en Firestore
const TaskList = () => {
  const { user } = useAuth(); //obtenemos el usuario
  // Estado para guardar las tareas
  const [tasks, setTasks] = useState([]);
  // Estado para manejar el "cargando..."
  const [loading, setLoading] = useState(true);

  //Funcion para eliminar tarea
  const deleteTask = async (taskId) => {
    const ok = window.confirm("¿Seguro querés eliminar esta tarea?");
    if (!ok) return;
    try {
      await deleteDoc(doc(db, "tasks", taskId));
      console.log("Tarea eliminada: ", taskId);

      // actualizamos estado local para que desaparezca sin recargar
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    } catch (error) {
      console.log("Error eliminando tarea: ", error);
    }
  };
  // useEffect se ejecuta una sola vez cuando el componente se monta
  useEffect(() => {
    if (!user) return; // si no hay usuario no hacemos nada

    // Función asíncrona que obtiene las tareas de Firebase
    const fetchTasks = async () => {
      try {
        // Creamos un query filtrando solo las tareas del usuario
        const getUserTasks = query(
          collection(db, "tasks"), // colección en minúscula si tu base se llama "tasks"
          where("userID", "==", user.uid) // debe coincidir EXACTAMENTE con el campo del documento
        );

        // Obtiene todos los documentos de la colección "task"
        const querySnapshot = await getDocs(getUserTasks);
        // Mapeamos cada documento a un objeto con su id y datos
        const tasksData = querySnapshot.docs.map((doc) => ({
          id: doc.id, // ID único del documento
          ...doc.data(), // Datos de la tarea (title, date, description, etc.)
        }));

        // Guardamos en el estado
        setTasks(tasksData);
      } catch (error) {
        console.error("Error fetching tasks: ", error);
      } finally {
        // Quitamos el estado de "cargando"
        setLoading(false);
      }
    };

    fetchTasks(); // Ejecutamos la función
  }, [user]); // [] asegura que se ejecute solo al montar y depende del user

  // Si todavía está cargando, mostramos un mensaje
  if (loading) return <p>Loading tasks...</p>;

  // Si no hay tareas guardadas, mostramos mensaje
  if (tasks.length === 0) return <p>No tasks found.</p>;

  // Renderizamos la lista de tareas en tarjetas
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-card">
          <div className="task-panel">
            <button
              className="btn-basic btn-remove"
              onClick={() => deleteTask(task.id)}
            >
              x
            </button>
            <p className="task-date">
              {/* Convertimos la fecha de Firebase a formato legible */}
              {task.date?.toDate().toLocaleDateString("es-ES")}
            </p>
          </div>
          <h3>{task.title}</h3>
          <textarea
            className="task-description"
            readOnly
            value={task.description}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;
