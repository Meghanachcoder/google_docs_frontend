import { useEffect, useRef, useState } from "react";
import Toolbar from "./Toolbar.jsx";

function Editor({ document, canShare, onSave, onShare }) {
  const [title, setTitle] = useState(document.title || "");
  const editorRef = useRef(null);

  useEffect(() => {
    setTitle(document.title || "");

    if (editorRef.current) {
      editorRef.current.innerHTML = document.content || "";
    }
  }, [document]);

  function handleFormat(command, value = null) {
    editorRef.current?.focus();
    window.document.execCommand(command, false, value);
  }

  function handleSave() {
    onSave({
      ...document,
      title,
      content: editorRef.current?.innerHTML || "",
    });
  }

  return (
    <article className="editor-card">
      <div className="editor-topbar">
        <input
          className="title-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Untitled document"
          aria-label="Document title"
        />

        <div className="editor-actions">
          {canShare && (
            <button type="button" className="secondary-button" onClick={onShare}>
              Share
            </button>
          )}

          <button type="button" className="primary-button" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      <Toolbar onFormat={handleFormat} />

      <div
        ref={editorRef}
        className="rich-editor"
        contentEditable
        suppressContentEditableWarning
        aria-label="Document content editor"
      />
    </article>
  );
}

export default Editor;
