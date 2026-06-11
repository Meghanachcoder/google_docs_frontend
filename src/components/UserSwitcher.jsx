function UserSwitcher({ users, currentUser, onChange }) {
  return (
    <label className="user-switcher">
      <span>Current user</span>
      <select
        value={currentUser?._id || ""}
        onChange={(event) => {
          const selectedUser = users.find((user) => user._id === event.target.value);
          onChange(selectedUser || null);
        }}
      >
        {users.map((user) => (
          <option key={user._id} value={user._id}>
            {user.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default UserSwitcher;
