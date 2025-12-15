import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (e.g., send to backend)
    alert('Message sent!');
  };

  return (
    <section id="contact" className="py-20 container mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Contact Me</h2>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <input type="text" placeholder="Name" className="w-full p-2 mb-4 border" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
        <input type="email" placeholder="Email" className="w-full p-2 mb-4 border" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <textarea placeholder="Message" className="w-full p-2 mb-4 border" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}></textarea>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Send</button>
      </form>
    </section>
  );
};

export default Contact;