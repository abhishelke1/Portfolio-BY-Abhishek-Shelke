import { useRef, useEffect } from "react";
import { FiX } from "react-icons/fi";
export default function Dialog({ children, onClose, title, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-inner">
        <button className="close" aria-label="Close" onClick={onClose}>
          <FiX />
        </button>
        {children}
      </div>
    </dialog>
  );
}
