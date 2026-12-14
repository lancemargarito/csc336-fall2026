import { useDraggable } from "@dnd-kit/react";

export function Draggable({ id, children }) {
  const { ref } = useDraggable({ id });

  return (
    <div ref={ref} style={{ padding: 8, margin: "8px", border: "1px dashed #FFFFFF", cursor: "grab" }}>
      {children}
    </div>
  );
}