import React, { useState } from "react";
import "../card-style.css";
import { db } from "../firebaseConfig";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { keyPress } from "../helpers/validator";
import { useAuth } from "../context/AuthContext";

const BaseCard = () => {
  const { user } = useAuth(); // obtenemos el user
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  //fecha actual
  const today = new Date().toISOString().split("T")[0];
  //Contador de palabras
  const [wordCount, setWordCount] = useState(0);

  const handleDescription = (e) => {
    const value = e.target.value;
    //enviamos a guardar
    setDescription(value);

    // Contamos cada letra
    setWordCount(value.length);
  };

  //Validate Descriptions
  const validateDescription = (e) => {
    // Permitir teclas de control como backspace, delete, flechas
    const controlKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
    ];

    if (wordCount >= 150 && !controlKeys.includes(e.key)) {
      e.preventDefault();
    } else {
      return;
    }
  };

  const handleSaveTask = async (e) => {
    e.preventDefault(); // evita recargar la página}

    try {
      await addDoc(collection(db, "tasks"), {
        title,
        date: Timestamp.fromDate(new Date(date)),
        description,
        createAt: Timestamp.now(),
        userID: user.uid, //vinculamos la tarea al usuario
      });

      alert("Task saved successfully!");

      // limpiar inputs
      setTitle("");
      setDate("");
      setDescription("");
    } catch (error) {
      console.error("Error saving task: ", error);
    }
  };

  return (
    <div className="base-card">
      <h2>Create Task</h2>
      <form onSubmit={handleSaveTask}>
        <input
          className="normal"
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={keyPress}
          onPaste={(e) => e.preventDefault()} // evita pegar
          onCopy={(e) => e.preventDefault()} // evita copiar
        />
        <input
          className="normal"
          type="date"
          min={today}
          required
          value={date}
          onKeyDown={(e) => e.preventDefault()} // bloquea tecleo manual
          onChange={(e) => {
            setDate(e.target.value);
          }}
        />
        <textarea
          name="description"
          placeholder="Máx. 50 Words"
          value={description}
          // onChange={(e) => setDescription(e.target.value)}
          onChange={(e) => {
            handleDescription(e);
          }}
          onKeyDown={validateDescription}
          onPaste={(e) => e.preventDefault()} // evita pegar
          onCopy={(e) => e.preventDefault()} // evita copiar
        ></textarea>
        <div className="cont-word">
          <p>{wordCount}/150</p>
        </div>
        <button type="submit" className="btn-basic btn-save">
          Save
        </button>
      </form>
    </div>
  );
};

export default BaseCard;
