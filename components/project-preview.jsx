// Illustrative interfaces from the two completed project descriptions.
export default function ProjectPreview({ type }) {
  if (type === 'library') {
    const books = [
      ['The Art of Computer Programming', 'Donald Knuth', 'Available'],
      ['Design Patterns', 'Gamma et al.', 'Issued'],
      ['Refactoring', 'Martin Fowler', 'Available'],
    ];
    return (
      <div className="mini-library" aria-hidden="true">
        <small>Library Management System</small><h4>Collection</h4>
        {books.map(([title, author, status]) => (
          <div className="book-row" key={title}>
            <span><b>{title}</b><small>{author}</small></span><em>{status}</em>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="mini-chat" aria-hidden="true">
      <small>HaloChat</small><h4>A friend</h4>
      <p>Hey! How’s the project going?</p>
      <p>One step closer. Want a peek?</p>
      <p>Always.</p>
    </div>
  );
}
