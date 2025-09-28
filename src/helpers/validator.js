// --- Metodo para validar inputs ---

//validacion de solo texto
export const onlyText = (e) => {
  const regex = /^[a-zA-Z?\s]*$/;
   // Teclas que siempre deben permitirse
  const allowedKeys = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Tab",
    "Enter",
  ];

  if (!regex.test(e.key) && !allowedKeys.includes(e.key)) {
    e.preventDefault(); // bloquea lo que no coincida
  }
};
//validacion en tiempo real de teclas
// en donde se use sera con keydown
export const keyPress = (e) => {
  // Permitimos letras, números y espacios
  const regex = /^[a-zA-Z0-9\s]$/;

  // Teclas que siempre deben permitirse
  const allowedKeys = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Tab",
    "Enter",
  ];

  if (!regex.test(e.key) && !allowedKeys.includes(e.key)) {
    e.preventDefault(); // bloquea lo que no coincida
  }
};


export const isValidDate = (dateString) => {
  if (!dateString) return false;

  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;

  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};



/*
REGEX DE FECHA

const regex = /^\d{4}-\d{2}-\d{2}$/;
^ → indica inicio de la cadena. Es decir, que no puede haber nada antes.

\d{4} → exactamente 4 dígitos (0-9). Esto representa el año.

- → un guion literal, que separa año y mes.

\d{2} → exactamente 2 dígitos. Esto representa el mes.

- → otro guion literal, que separa mes y día.

\d{2} → exactamente 2 dígitos. Esto representa el día.

$ → indica final de la cadena. No puede haber nada después.


MAPEO DE FECHA

const [year, month, day] = dateString.split("-").map(Number);
1). dateString.split("-") → toma el string "2025-09-13" y lo separa en un array usando el guion - como separador:

["2025", "09", "13"]
2). .map(Number) → convierte cada string a número:

[2025, 9, 13]
*/ 