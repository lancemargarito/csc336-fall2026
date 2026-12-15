import { useDraggable } from "@dnd-kit/react";

// Make and return a draggable element. Requires passing an id and anything going inside the element (book info).
export function Draggable({ id, children }) {
  const { ref } = useDraggable({ id });

  return (
    <div ref={ref} style={{ padding: 8, margin: "8px", border: "1px dashed #FFFFFF", cursor: "grab" }}>
      {children}
    </div>
  );
}