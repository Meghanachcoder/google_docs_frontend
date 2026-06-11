const commands = [
  { label: "Bold", command: "bold" },
  { label: "Italic", command: "italic" },
  { label: "Underline", command: "underline" },
  { label: "Bullets", command: "insertUnorderedList" },
  { label: "Numbers", command: "insertOrderedList" },
];

function Toolbar({ onFormat }) {
  return (
    <div className="toolbar" aria-label="Formatting toolbar">
      {commands.map((item) => (
        <button key={item.command} type="button" onClick={() => onFormat(item.command)}>
          {item.label}
        </button>
      ))}

      <button type="button" onClick={() => onFormat("formatBlock", "h2")}>
        Heading
      </button>

      <button type="button" onClick={() => onFormat("formatBlock", "p")}>
        Paragraph
      </button>
    </div>
  );
}

export default Toolbar;
