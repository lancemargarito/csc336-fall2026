import { useDroppable } from "@dnd-kit/react";

export function Droppable({ id, children }) {
  const { ref } = useDroppable({ id });

  return (
    <div ref={ref} style={{ width: 300, minHeight: 300, border: "2px solid", margin: "5px"}}>
      {children}
    </div>
  );
}