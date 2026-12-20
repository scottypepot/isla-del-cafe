import { useEffect } from "react";

// Stops the browser's default drag behaviour on images, links and buttons, so
// dragging them never shows a ghost image or a URL preview.
//
// The CSS in index.css (-webkit-user-drag: none) covers Chrome and Safari;
// this listener covers browsers that ignore it (e.g. Firefox) and any element
// added later. Dragging selected text is left alone, so normal text can still
// be selected, copied and dragged.
export default function useDisableDrag() {
  useEffect(() => {
    const handleDragStart = (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("img, a, button")
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener("dragstart", handleDragStart);
    return () => document.removeEventListener("dragstart", handleDragStart);
  }, []);
}
