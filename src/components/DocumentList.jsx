function DocumentList({ owned, shared, activeDocumentId, onSelect }) {
  return (
    <div className="document-list">
      <DocumentGroup
        title="My documents"
        documents={owned}
        activeDocumentId={activeDocumentId}
        emptyText="No owned documents yet."
        showOwner={false}
        onSelect={onSelect}
      />

      <DocumentGroup
        title="Shared with me"
        documents={shared}
        activeDocumentId={activeDocumentId}
        emptyText="No shared documents yet."
        showOwner
        onSelect={onSelect}
      />
    </div>
  );
}

function DocumentGroup({
  title,
  documents,
  activeDocumentId,
  emptyText,
  showOwner = false,
  onSelect,
}) {
  return (
    <section className="document-group">
      <h2>{title}</h2>

      {documents.length === 0 ? (
        <p className="empty-list">{emptyText}</p>
      ) : (
        <ul>
          {documents.map((document) => (
            <li key={document._id}>
              <button
                className={document._id === activeDocumentId ? "doc-link active" : "doc-link"}
                onClick={() => onSelect(document._id)}
              >
                <span>{document.title}</span>
                {showOwner && document.owner?.name && (
                  <small>Owner: {document.owner.name}</small>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default DocumentList;
