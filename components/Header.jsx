const sections = ['Home', 'Work', 'About', 'Notes', 'Contact'];

export default function Header({ onResume }) {
  return (
    <header className="site-header">
      <nav className="wrap" aria-label="Main navigation">
        {sections.map(section => (
          <a key={section} href={'#' + section.toLowerCase()}>{section}</a>
        ))}
        <button type="button" onClick={onResume}>Résumé</button>
      </nav>
    </header>
  );
}
