import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Elijah Malay. All Rights Reserved.</p>

      <div className="footer-socials">
        {/* Facebook */}
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <svg className="icon" viewBox="0 0 24 24">
            <path
              d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.03H8.1v-2.9h2.34V9.64c0-2.32 1.38-3.6 3.48-3.6.99 0 2.03.18 2.03.18v2.24h-1.14c-1.12 0-1.47.7-1.47 1.42v1.7h2.5l-.4 2.9h-2.1V22c4.78-.8 8.44-4.94 8.44-9.93z"
            />
          </svg>
        </a>

        {/* LinkedIn */}
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <svg className="icon" viewBox="0 0 24 24">
            <path
              d="M19 3A2.94 2.94 0 0 1 22 6V18A2.94 2.94 0 0 1 19 21H5A2.94 2.94 0 0 1 2 18V6A2.94 2.94 0 0 1 5 3H19M8 17V10H5V17H8M6.5 
              8.7A1.7 1.7 0 1 0 6.5 5.3A1.7 1.7 0 0 0 6.5 8.7M19 17V13.5C19 
              11.5 17.7 10 15.8 10C14.7 10 13.8 10.6 13.4 11.3V10H10V17H13.4V13.8C13.4 
              12.8 14.1 12 15.1 12C16.1 12 16.6 12.7 16.6 13.8V17H19Z"
            />
          </svg>
        </a>

        {/* WhatsApp */}
        <a href="https://wa.me/+393510255575" target="_blank" rel="noopener noreferrer">
          <svg className="icon" viewBox="0 0 24 24">
            <path
              d="M16.2 13.7c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 
              1.1-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.4-1.6-.9-.8-1.6-1.9-1.7-2.2-.2-.3 
              0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 
              0-.5.1-.7.3-.2.3-.9.9-.9 2.3 0 1.3.9 2.6 1 2.8.1.2 1.7 2.6 4.1 
              3.7 2.4 1.1 2.4.7 2.8.7.4 0 1.4-.6 1.6-1.1.2-.5.2-1 .2-1.1-.1-.1-.3-.2-.6-.3M12 
              2A10 10 0 0 0 2 12C2 15 3.1 17.7 5 19.7L4 22.9L7.3 22C9.2 
              22.9 11.5 23 12 23A10 10 0 0 0 12 2Z"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}
