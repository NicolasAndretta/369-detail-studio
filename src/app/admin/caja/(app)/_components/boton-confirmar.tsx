"use client";

// Botón de enviar que pide confirmación antes de borrar algo.
export function BotonConfirmar({
  texto,
  pregunta,
  className = "abtn abtn--danger",
}: {
  texto: string;
  pregunta: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!window.confirm(pregunta)) e.preventDefault();
      }}
    >
      {texto}
    </button>
  );
}
