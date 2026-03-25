function SocialLinks({ contact, className = '' }) {
  const items = [
    {
      label: 'GitHub',
      href: contact.github,
      fallback: contact.githubLabel,
    },
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      fallback: contact.linkedinLabel,
    },
  ];

  return (
    <div className={className ? `social-links ${className}` : 'social-links'}>
      {items.map((item) =>
        item.href ? (
          <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
            {item.label}
          </a>
        ) : (
          <span key={item.label} className="disabled-link">
            {item.fallback}
          </span>
        ),
      )}
    </div>
  );
}

export default SocialLinks;
