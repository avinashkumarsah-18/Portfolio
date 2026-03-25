function Footer({ name }) {
  return (
    <footer className="footer">
      <p>{`Copyright ${new Date().getFullYear()} ${name}. Built with React and attention to detail.`}</p>
    </footer>
  );
}

export default Footer;
