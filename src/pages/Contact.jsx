import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(function (previousData) {
      return {
        ...previousData,
        [name]: value,
      };
    });

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  const inputClass =
    "w-full border border-border bg-surface text-body rounded-lg px-4 py-3 outline-none focus:border-accent transition-colors";

  const labelClass =
    "block text-sm font-semibold text-body mb-2";

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Page heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-brand mb-3">
          Contact Us
        </h1>

        <p className="text-muted leading-6">
          Have a question, suggestion or feedback? Use the form below to
          share it with us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Contact information */}
        <div className="md:col-span-1 space-y-5">

          <div className="bg-brand text-white rounded-xl p-7">
            <Mail className="mb-5 text-teal-300" size={30} />

            <h2 className="text-xl font-bold mb-3">
              Get in Touch
            </h2>

            <p className="text-gray-300 leading-7">
              We welcome your feedback and suggestions about the SkillAid
              platform.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-7">
            <MessageSquare className="text-accent mb-4" size={28} />

            <h3 className="font-bold text-brand mb-2">
              Your Feedback Matters
            </h3>

            <p className="text-muted text-sm leading-6">
              Your ideas can help us improve the learning experience.
            </p>
          </div>

        </div>

        {/* Contact form */}
        <div className="md:col-span-2 bg-surface border border-border rounded-xl p-6 md:p-9">

          {submitted && (
            <div
              role="status"
              className="bg-accent/10 border border-accent/30 text-brand rounded-lg p-4 mb-6"
            >
              Your form has passed validation. This demo does not send or
              store messages because it has no backend.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>

              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Enter message subject"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Message
              </label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Write your message..."
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-accent hover:bg-brand text-white font-semibold rounded-lg px-6 py-3 transition-colors"
            >
              Submit Message
              <Send size={17} />
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;