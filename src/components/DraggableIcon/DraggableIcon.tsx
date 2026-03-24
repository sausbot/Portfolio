import { useRef } from 'react';
import Draggable, { type DraggableData, type DraggableEvent } from 'react-draggable';
import styles from './DraggableIcon.module.css';

const DRAG_THRESHOLD = 5;

interface Props {
  iconSrc: string;
  label: string;
  defaultPosition: { x: number; y: number };
  onActivate: () => void;
}

export default function DraggableIcon({ iconSrc, label, defaultPosition, onActivate }: Props) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const startPos = useRef<{ x: number; y: number } | null>(null);
  const didDrag = useRef(false);

  const handleStart = (_e: DraggableEvent, data: DraggableData) => {
    startPos.current = { x: data.x, y: data.y };
    didDrag.current = false;
  };

  const handleDrag = (_e: DraggableEvent, data: DraggableData) => {
    if (!startPos.current) return;
    const dist = Math.hypot(data.x - startPos.current.x, data.y - startPos.current.y);
    if (dist > DRAG_THRESHOLD) didDrag.current = true;
  };

  const handleStop = () => {
    if (!didDrag.current) {
      onActivate();
    }
  };

  return (
    // Draggable applies transform: translate(x, y) to the node.
    // The node is position: absolute; top: 50%; left: 50%; margin: -48px 0 0 -48px
    // so defaultPosition offsets the icon center relative to the viewport center.
    <Draggable
      nodeRef={nodeRef as React.RefObject<HTMLElement>}
      defaultPosition={defaultPosition}
      onStart={handleStart}
      onDrag={handleDrag}
      onStop={handleStop}
    >
      <div ref={nodeRef} className={styles.wrapper}>
        <div className={styles.iconContainer}>
          <img src={iconSrc} alt={label} draggable={false} />
        </div>
        <span className={styles.label}>{label}</span>
      </div>
    </Draggable>
  );
}
