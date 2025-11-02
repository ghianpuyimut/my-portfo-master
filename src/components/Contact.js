export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>🫧 Contact Me 🫧</h2>
      <p>Let's discuss, learn, and imagine together 🌊</p>

      <div className="contact-buttons">
        <a href="mailto:ghianazzahira@gmail.com" className="contact-btn">
          📧 Email
        </a>
        <a
          href="https://wa.me/+6281259887671"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          📱 WhatsApp
        </a>
        <a
          href="https://instagram.com/ghnclo.o"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          📸 Instagram
        </a>
      </div>

      <div className="bubbles">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>
    </section>
  );
}
