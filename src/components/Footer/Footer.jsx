import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerLeft">
          <span className="footerMark" aria-hidden="true" />
          <div>
            <div className="footerTitle">React Task Badge Board</div>
            <div className="footerSub">Status & priority badges + filtering demo.</div>
          </div>
        </div>

        <div className="footerRight">
          <a className="footerLink" href="#" aria-label="Back to top">
            Home
          </a>
          <a className="footerLink" href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

