import React, { useState } from 'react'

function contact() {
    const [form, setForm] = useState({nom : '', email : '', message: ''})
    const handleChange = (e) => {
        setForm({...form, [e.target.name] : e.target.value})
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        alert('Message envoyé!')
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
        <input type="text" name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} required />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  )
}

export default contact