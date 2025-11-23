export default function ContactUs() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      
      <p className="mb-4 text-lg">
        We’d love to hear from you! Whether you have a question about our products, your order, collaborations, 
        or just want to share your feedback — the team at <strong>Saad Lala</strong> is always ready to assist.
      </p>
      
      <h2 className="text-2xl font-semibold mt-6 mb-2">Get In Touch</h2>
      <p className="mb-4">
        You can reach us through the form below or connect with us via our social media platforms. 
        Your opinions and suggestions matter to us!
      </p>

      <form className="space-y-4 mt-6">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" className="w-full p-2 border rounded" placeholder="Your Name" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input type="email" className="w-full p-2 border rounded" placeholder="your@email.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea className="w-full p-2 border rounded" rows="5" placeholder="Type your message here..."></textarea>
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send Message</button>
      </form>

      <h2 className="text-2xl font-semibold mt-10 mb-2">Contact Details</h2>
      <p className="mb-1"><strong>Email:</strong> support@saadlala.com</p>
      <p className="mb-1"><strong>Phone:</strong> +92 300 1234567</p>
      <p className="mb-1"><strong>Location:</strong> Karachi, Pakistan</p>
    </div>
  );
}
