import emailjs from "emailjs-com";

export default function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_hgc7379",
      "template_2dpg5zv",
      e.target,
      "_J7j6FVozzbCjnjPk"
    );

    e.target.reset();
    alert("Message sent successfully!");
  };

  return (
    <section id="contact" className="bg-[#020617] py-20">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Contact <span className="text-violet-400">Me</span>
        </h2>

        <form
          onSubmit={sendEmail}
          className="bg-[#0f172a] p-8 rounded-xl border border-gray-700"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full mb-4 p-3 rounded bg-[#020617] text-white border border-gray-600"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full mb-4 p-3 rounded bg-[#020617] text-white border border-gray-600"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full mb-4 p-3 rounded bg-[#020617] text-white border border-gray-600"
          />

          <button
            type="submit"
            className="w-full bg-violet-500 py-3 rounded-lg text-white hover:bg-violet-600 transition"
          >
            Send Message
          </button>
        </form>

        {/* WhatsApp */}
        <p className="text-gray-400 text-center mt-6">
          Or WhatsApp me:{" "}
          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="text-violet-400"
          >
            +91 8977103075
          </a>
        </p>

      </div>
    </section>
  );
}