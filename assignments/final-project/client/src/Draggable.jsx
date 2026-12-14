import { useDraggable } from "@dnd-kit/react";

export function Draggable({ id, children }) {
  const { ref } = useDraggable({ id });

  return (
    <div ref={ref} style={{ padding: 8, margin: "8px 0", border: "1px solid #FFFFFF", borderRadius: 4, cursor: "grab" }}>
      {children}
    </div>
  );
}