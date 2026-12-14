import {useState} from 'react';
import {DragDropProvider} from "@dnd-kit/react";
import {Draggable} from './Draggable.jsx'
import {Droppable} from './Droppable.jsx'

export default function Books() {

    const categories = ["Finished", "Reading", "Plan to Read"];
    const [category, setCategory] = useState();
    const [isDropped, setisDropped] = useState(false);


    return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) return;

        const {target} = event.operation;
        setIsDropped(target?.id === 'droppable');
      }}
    >
      {!isDropped && <Draggable />}

      <Droppable id="droppable">
        {isDropped && <Draggable />}
      </Droppable>
    </DragDropProvider>
  );
}

