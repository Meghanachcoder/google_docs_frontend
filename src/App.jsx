import { useEffect, useState } from "react";
import {
  createDocument,
  getDocument,
  getDocuments,
  getUsers,
  saveDocument,
  shareDocument,
  uploadFile,
} from "./api";
import DocumentList from "./components/DocumentList.jsx";
import Editor from "./components/Editor.jsx";
import FileUpload from "./components/FileUpload.jsx";
import ShareModal from "./components/ShareModal.jsx";
import UserSwitcher from "./components/UserSwitcher.jsx";

const CURRENT_USER_KEY = "ajaia_current_user_id";

function getOwnerId(document) {
  return (document?.owner?._id || document?.owner || "").toString();
}

function pickInitialUser(loadedUsers) {
  const savedUserId = localStorage.getItem(CURRENT_USER_KEY);
  const savedUser = loadedUsers.find((user) => user._id === savedUserId);
  const meghanaUser = loadedUsers.find((user) => user.email === "meghana@example.com");

  return savedUser || meghanaUser || loadedUsers[0] || null;
}

function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [documents, setDocuments] = useState({ owned: [], shared: [] });
  const [activeDocument, setActiveDocument] = useState(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      try {
        const loadedUsers = await getUsers();
        setUsers(loadedUsers);
        setCurrentUser(pickInitialUser(loadedUsers));
      } catch (error) {
        setMessage("Could not load users. Run the backend seed command first.");
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();
  }, []);

  useEffect(() => {
    if (!currentUser) {
      return undefined;
    }

    let isCancelled = false;
    const userId = currentUser._id;

    async function loadDocumentsForUser() {
      try {
        const loadedDocuments = await getDocuments(userId);

        if (!isCancelled) {
          setDocuments(loadedDocuments);
          setActiveDocument(null);
        }
      } catch (error) {
        if (!isCancelled) {
          setMessage("Could not load documents.");
        }
      }
    }

    loadDocumentsForUser();

    return () => {
      isCancelled = true;
    };
  }, [currentUser]);

  async function refreshDocuments(userId = currentUser?._id) {
    if (!userId) {
      return;
    }

    try {
      const loadedDocuments = await getDocuments(userId);
      setDocuments(loadedDocuments);
    } catch (error) {
      setMessage("Could not load documents.");
    }
  }

  function handleUserChange(user) {
    setCurrentUser(user);

    if (user?._id) {
      localStorage.setItem(CURRENT_USER_KEY, user._id);
    }
  }

  async function handleCreateDocument() {
    if (!currentUser) {
      return;
    }

    try {
      const document = await createDocument(currentUser._id);
      await refreshDocuments(currentUser._id);
      setActiveDocument(document);
      setMessage("New document created.");
    } catch (error) {
      setMessage("Could not create document.");
    }
  }

  async function handleSelectDocument(documentId) {
    try {
      const document = await getDocument(documentId, currentUser._id);
      setActiveDocument(document);
      setMessage("");
    } catch (error) {
      setMessage("Could not open document.");
    }
  }

  async function handleSaveDocument(updatedDocument) {
    try {
      const savedDocument = await saveDocument(updatedDocument._id, {
        title: updatedDocument.title,
        content: updatedDocument.content,
        userId: currentUser._id,
      });

      setActiveDocument(savedDocument);
      await refreshDocuments(currentUser._id);
      setMessage("Document saved.");
    } catch (error) {
      setMessage("Could not save document.");
    }
  }

  async function handleShare(userIdToShareWith) {
    try {
      const updatedDocument = await shareDocument(
        activeDocument._id,
        currentUser._id,
        userIdToShareWith
      );

      setActiveDocument(updatedDocument);
      await refreshDocuments(currentUser._id);
      setIsShareOpen(false);
      setMessage("Document shared.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not share document.");
    }
  }

  async function handleUpload(file, documentId) {
    try {
      const result = await uploadFile({
        file,
        ownerId: currentUser._id,
        documentId,
      });

      await refreshDocuments(currentUser._id);
      setActiveDocument(result.document);
      setMessage("File imported.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not import file.");
    }
  }

  const canShare =
    activeDocument &&
    currentUser &&
    getOwnerId(activeDocument) === currentUser._id.toString();

  if (isLoading) {
    return <main className="app-shell">Loading workspace...</main>;
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Ajaia Docs</p>
          <h1>Collaborative Document Editor</h1>
          <p className="subtle">
            Create, edit, import, and share lightweight rich-text documents.
          </p>
        </div>

        <UserSwitcher
          users={users}
          currentUser={currentUser}
          onChange={handleUserChange}
        />
      </header>

      {message && <div className="status-message">{message}</div>}

      <section className="workspace">
        <aside className="sidebar">
          <button className="primary-button" onClick={handleCreateDocument}>
            New document
          </button>

          <FileUpload
            activeDocument={activeDocument}
            onUpload={handleUpload}
          />

          <DocumentList
            owned={documents.owned}
            shared={documents.shared}
            activeDocumentId={activeDocument?._id}
            onSelect={handleSelectDocument}
          />
        </aside>

        <section className="editor-panel">
          {activeDocument ? (
            <>
              <Editor
                document={activeDocument}
                canShare={canShare}
                onSave={handleSaveDocument}
                onShare={() => setIsShareOpen(true)}
              />

              {isShareOpen && (
                <ShareModal
                  users={users}
                  currentUser={currentUser}
                  document={activeDocument}
                  onClose={() => setIsShareOpen(false)}
                  onShare={handleShare}
                />
              )}
            </>
          ) : (
            <div className="empty-state">
              <h2>Select or create a document</h2>
              <p>
                Start a new draft, open an existing document, or import a .txt
                or .md file.
              </p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
