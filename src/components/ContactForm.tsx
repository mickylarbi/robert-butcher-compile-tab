import { send } from "@emailjs/browser";
import { motion } from "motion/react";
import {
  useState,
  type ChangeEventHandler,
  type SubmitEventHandler,
} from "react";
import toast, { Toaster } from "react-hot-toast";

type ErrorType = { email?: string; name?: string; message?: string };

const formDataDefaultValues = {
  name: "",
  email: "",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState(formDataDefaultValues);

  const [errors, setErrors] = useState<ErrorType>({});

  const [isSending, setIsSending] = useState(false);

  const handleChange: ChangeEventHandler<HTMLElement, HTMLElement> = (e) => {
    const { name, value } = e.target as HTMLTextAreaElement;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    const errors: ErrorType = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.email) errors.email = "Emails is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.message) errors.message = "Error message is required";

    return errors;
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setIsSending(true);

      send("service_psesywb", "template_m6cke9g", formData, "NwrRPA7IhkJIa1oo4")
        .then((response) => {
          console.log("SUCCESS!", response.status, response.text);
          toast.success("Message sent!");
          setFormData(formDataDefaultValues);
        })
        .catch((error) => {
          console.log("Error sending message", error);
          toast.error("Failed to send message. Please try again...");
        })
        .finally(() => {
          setIsSending(false);
        });
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-4" id="contact">
      <Toaster />
      <h2 className="my-8 text-center text-4xl font-semibold tracking-tighter">
        Let's connect
      </h2>
      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        action=""
        onSubmit={handleSubmit}
      >
        {/* Name */}
        <div className="mb-4">
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            placeholder="Name"
            onChange={handleChange}
            className="mb-8 w-full appearance-none rounded-lg border border-gray-900 bg-transparent px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
          />
          {errors.name && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              aria-live="polite"
              className="text-sm text-pink-700"
            >
              {errors.name}
            </motion.p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            placeholder="Email"
            onChange={handleChange}
            className="mb-8 w-full appearance-none rounded-lg border border-gray-900 bg-transparent px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
          />
          {errors.email && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              aria-live="polite"
              className="text-sm text-pink-700"
            >
              {errors.email}
            </motion.p>
          )}
        </div>

        {/* Message */}
        <div className="mb-4">
          <textarea
            id="message"
            name="message"
            value={formData.message}
            placeholder="Message"
            onChange={handleChange}
            rows={4}
            className="mb-8 w-full appearance-none rounded-lg border border-gray-900 bg-transparent px-3 py-2 text-sm focus:border-gray-400 focus:outline-none "
          />
          {errors.message && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              aria-live="polite"
              className="text-sm text-pink-700"
            >
              {errors.message}
            </motion.p>
          )}
        </div>
        <button
          type="submit"
          className={`mb-8 w-full rounded bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-yellow-50 ${isSending ? "cursor-not-allowed opacity-50" : ""}`}
          disabled={isSending}
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </motion.form>
    </div>
  );
};

export default ContactForm;
