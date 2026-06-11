import { useState } from "react";

function ShareModal({ users, currentUser, document, onClose, onShare }) {
  const alreadySharedIds = new Set(
    (document.sharedWith || []).map((user) => user._id || user)
  );
  const shareTargets = users.filter(
    (user) => user._id !== currentUser._id && !alreadySharedIds.has(user._id)
  );
  const [selectedUserId, setSelectedUserId] = useState(shareTargets[0]?._id || "");

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h2>Share document</h2>
          <button type="button" className="text-button" onClick={onClose}>
            Close
          </button>
        </div>

        <p className="subtle">
          Grant another seeded user access to this document.
        </p>

        {shareTargets.length === 0 ? (
          <p>There are no more users to share this document with.</p>
        ) : (
          <>
            <label className="field-label">
              Share with
              <select
                value={selectedUserId}
                onChange={(event) => setSelectedUserId(event.target.value)}
              >
                {shareTargets.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="primary-button"
              onClick={() => onShare(selectedUserId)}
              disabled={!selectedUserId}
            >
              Grant access
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ShareModal;
