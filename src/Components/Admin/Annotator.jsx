import React, { useState, forwardRef, useImperativeHandle, useRef } from "react";
import { Stage, Layer, Rect, Text, Image as KonvaImage } from "react-konva";
import useImage from "use-image";

const Annotator = forwardRef(({ imgUrl }, ref) => {
  const [image] = useImage(imgUrl, "anonymous");
  const [shapes, setShapes] = useState([]);
  const [tool, setTool] = useState("Caries");
  const [newShape, setNewShape] = useState(null);

  const stageRef = useRef();

  // expose stageRef to parent
  useImperativeHandle(ref, () => stageRef.current);

  const handleMouseDown = (e) => {
    const pos = e.target.getStage().getPointerPosition();
    setNewShape({ x: pos.x, y: pos.y, width: 0, height: 0, label: tool });
  };

  const handleMouseMove = (e) => {
    if (!newShape) return;
    const pos = e.target.getStage().getPointerPosition();
    setNewShape({
      ...newShape,
      width: pos.x - newShape.x,
      height: pos.y - newShape.y,
    });
  };

  const handleMouseUp = () => {
    if (newShape) {
      setShapes([...shapes, newShape]);
      setNewShape(null);
    }
  };

  return (
    <div className="flex flex-col items-center mb-6">
      <select
        className="cursor-pointer border p-2 rounded mb-2"
        value={tool}
        onChange={(e) => setTool(e.target.value)}
      >
        <option value="Caries">Caries</option>
        <option value="Stain">Stain</option>
        <option value="Scaling">Scaling</option>
      </select>

      <Stage
        ref={stageRef}
        width={250}
        height={250}
        className="shadow-lg"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        <Layer>
          <KonvaImage image={image} width={250} height={250} />
          {shapes.map((shape, i) => (
            <React.Fragment key={i}>
              <Rect
                x={shape.x}
                y={shape.y}
                width={shape.width}
                height={shape.height}
                stroke="red"
                draggable
              />
              <Text
                x={shape.x}
                y={shape.y - 15}
                text={shape.label}
                fontSize={14}
                fill="red"
              />
            </React.Fragment>
          ))}
          {newShape && (
            <Rect
              x={newShape.x}
              y={newShape.y}
              width={newShape.width}
              height={newShape.height}
              stroke="blue"
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
});

export default Annotator;
