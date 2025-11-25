import '../App.css' 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="/">Home</a> | 
        <a href="/about">About</a> | 
        <a href="/contact">Contact</a> | 
        <a href="/privacy-policy">Privacy Policy</a> | 
        <a href="/terms">Terms</a>
      </div>
      <div className="social-icons">
        <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">📘</a>
        <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">🐦</a>
        <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">📸</a>
      </div>
      <div className="copyright">
        &copy; {new Date().getFullYear()} Lost & Found Pets. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
