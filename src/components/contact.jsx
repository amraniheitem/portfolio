import React, { useState } from 'react';
import { Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);

    try {
      const result = await emailjs.send(
        'service_mjjqjff',    // Votre Service ID
        'template_1gjw9i6',   // Votre Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Amrani Heitem',
          reply_to: formData.email
        },
        '5xqnn3qgjOwo-LxfR'  // Votre Public Key
      );

      if (result.text === 'OK') {
        alert('✅ Message envoyé avec succès! Je vous répondrai dans les plus brefs délais.');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Erreur EmailJS:', error);
      alert('❌ Erreur lors de l\'envoi du message. Vous pouvez me contacter directement à amraniheitem@gmail.com');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="header-icon">
            <Send size={32} className="icon" />
          </div>
          <h3 className="section-title">Contact</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <p className="form-description">
            Vous avez un projet en tête ? N'hésitez pas à me contacter !
          </p>
          
          <div className="form-fields">
            <div className="form-group">
              <label className="form-label">Nom</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="form-input"
                required
                disabled={isLoading}
                placeholder="Votre nom complet"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="form-input"
                required
                disabled={isLoading}
                placeholder="votre.email@example.com"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="form-input"
                required
                disabled={isLoading}
                placeholder="Décrivez votre projet ou posez-moi vos questions..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              className={`submit-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              <Send size={20} className="btn-icon" />
              {isLoading ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;