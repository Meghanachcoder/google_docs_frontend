import { useRef, useState } from "react";

function FileUpload({ activeDocument, onUpload }) {
  const fileInputRef = useRef(null);
  const [importTarget, setImportTarget] = useState("new");

  function handleSubmit(event) {
    event.preventDefault();

    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      return;
    }

    onUpload(file, importTarget === "current" ? activeDocument?._id : null);
    event.target.reset();
  }

  return (
    <form className="upload-card" onSubmit={handleSubmit}>
      <h2>Import file</h2>
      <p className="subtle">Supports .txt and .md files up to 1 MB.</p>

      <input ref={fileInputRef} type="file" accept=".txt,.md" />

      <label className="radio-row">
        <input
          type="radio"
          name="importTarget"
          value="new"
          checked={importTarget === "new"}
          onChange={() => setImportTarget("new")}
        />
        Create new document
      </label>

      <label className="radio-row">
        <input
          type="radio"
          name="importTarget"
          value="current"
          checked={importTarget === "current"}
          disabled={!activeDocument}
          onChange={() => setImportTarget("current")}
        />
        Add to current document
      </label>

      <button type="submit" className="secondary-button">
        Import
      </button>
    </form>
  );
}

export default FileUpload;
