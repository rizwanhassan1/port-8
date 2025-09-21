export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 space-y-6">
      <h1 className="text-4xl font-bold text-center text-blue-700">Contact Me</h1>
      <p className="text-center text-gray-700">
        Feel free to reach out for AI development projects, collaborations, or inquiries.
      </p>

      {/* Simple Contact Form */}
      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <textarea
          placeholder="Your Message"
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          rows={5}
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>

      <p className="text-center text-gray-600 mt-4">
        Or email me directly at <span className="font-semibold">rizwanhassan335@gmail.com</span>
      </p>
    </div>
  )
}
