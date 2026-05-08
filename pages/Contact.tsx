
import React, { useState } from 'react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if(errors[name]) {
        setErrors(prev => ({...prev, [name]: ''}));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.nom) newErrors.nom = "Le nom est requis.";
    if (!formData.email) newErrors.email = "L'email est requis.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "L'adresse email est invalide.";
    if (!formData.sujet) newErrors.sujet = "Le sujet est requis.";
    if (!formData.message) newErrors.message = "Le message est requis.";
    return newErrors;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formErrors = validateForm();
    if(Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    setErrors({});
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ nom: '', email: '', sujet: '', message: '' });
    }, 1500);
  };

  const getInputClasses = (fieldName: string) => 
    `mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-askool-accent/50 focus:border-askool-accent bg-askool-blue text-white placeholder-gray-400 ${
        errors[fieldName] ? 'border-red-500' : 'border-gray-500'
    }`;

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-askool-blue">Contactez-nous</h1>
          <p className="mt-4 text-lg text-gray-600">
            Une question, une suggestion ? Notre équipe est à votre écoute.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-askool-light-gray p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-askool-blue mb-6">Envoyer un message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700">Nom complet</label>
                <input type="text" name="nom" id="nom" value={formData.nom} onChange={handleChange} required className={getInputClasses('nom')}/>
                {errors.nom && <p className="mt-1 text-sm text-red-600">{errors.nom}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className={getInputClasses('email')}/>
                 {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="sujet" className="block text-sm font-medium text-gray-700">Sujet</label>
                <input type="text" name="sujet" id="sujet" value={formData.sujet} onChange={handleChange} required className={getInputClasses('sujet')}/>
                 {errors.sujet && <p className="mt-1 text-sm text-red-600">{errors.sujet}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} required className={getInputClasses('message')}></textarea>
                 {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
              </div>
              <div>
                <Button type="submit" loading={status === 'sending'} className="w-full">
                  Envoyer le message
                </Button>
              </div>
            </form>
            {status === 'success' && (
              <div role="status" aria-live="polite" className="mt-4 text-center p-3 bg-green-100 text-green-800 rounded-md">
                Votre message a été envoyé avec succès ! Nous vous répondrons bientôt.
              </div>
            )}
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-askool-blue">Nos coordonnées</h3>
            <p className="text-gray-700">V.D.N, Cité Keur Gorgui<br/>Dakar, Sénégal</p>
            <p className="text-gray-700">contact@askool.sn</p>
            <p className="text-gray-700">+221 77 123 45 67</p>
            <div>
              <h4 className="font-semibold text-askool-blue">Suivez-nous</h4>
              <div className="flex space-x-4 mt-2">
                 <a href="#" className="text-gray-600 hover:text-askool-blue">Facebook</a>
                 <a href="#" className="text-gray-600 hover:text-askool-blue">LinkedIn</a>
                 <a href="#" className="text-gray-600 hover:text-askool-blue">TikTok</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;