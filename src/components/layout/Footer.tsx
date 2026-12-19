const contactEmail = 'freshposong@gmail.com'
const copyrightYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-copyright">
        Copyright © <span>FreshPoSong</span> {copyrightYear}
      </p>
      <a className="footer-email" href={`mailto:${contactEmail}`}>
        {contactEmail}
      </a>
    </footer>
  )
}
