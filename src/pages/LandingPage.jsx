import { useState, useEffect } from 'react'
import './LandingPage.css'

// PetCard component for displaying pet info cards with truncated description
const PetCard = ({ pet }) => {
  // Truncate description to 2 lines with ellipsis for longer descriptions
  const truncateDescription = (desc) => {
    const maxLength = 130 // approximately 2 lines
    if (desc.length > maxLength) {
      return desc.substring(0, maxLength) + '...'
    }
    return desc
  }

  return (
    <div className="pet-card">
      <img src={pet.image || '/default-pet.png'} alt={pet.name} className="pet-image" />
      <div className="pet-info">
        <h4>{pet.name}</h4>
        <p><strong>Breed:</strong> {pet.breed}</p>
        <p><strong>Location:</strong> {pet.location}</p>
        <p className="description">{truncateDescription(pet.description)}</p>
      </div>
    </div>
  )
}

// Sample testimonials data
const testimonials = [
  {
    id: 1,
    name: 'Alice Smith',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    quote: 'This platform helped me find my lost dog quickly! Highly recommend.'
  },
  {
    id: 2,
    name: 'John Doe',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    quote: 'Great community and easy to use. Found a stray cat through here.'
  }
]

const LandingPage = () => {
  const [lostPets, setLostPets] = useState([])
  const [foundPets, setFoundPets] = useState([])

  useEffect(() => {
    // Load lost and found pets from localStorage
    const lost = JSON.parse(localStorage.getItem('lostPets')) || []
    const found = JSON.parse(localStorage.getItem('foundPets')) || []
    setLostPets(lost)
    setFoundPets(found)
  }, [])

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>Find Your Furry Friend — Help Reunite Lost Pets</h1>
          <div className="hero-buttons">
            <a href="/add-lost-pet" className="btn btn-primary">Lost Pet</a>
            <a href="/add-found-pet" className="btn btn-secondary">Found Pet</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/pets-hero.jpg" alt="Happy pets" />
        </div>
      </section>

      {/* Lost Pets Section */}
      <section className="lost-pets-section">
        <h2>Recently Reported Lost Pets</h2>
        <div className="pets-grid">
          {lostPets.length > 0 ? lostPets.map((pet, idx) => (
            <PetCard key={idx} pet={pet} />
          )) : <p>No lost pets reported yet.</p>}
        </div>
      </section>

      {/* Found Pets Section */}
      <section className="found-pets-section">
        <h2>Recently Found Pets</h2>
        <div className="pets-grid">
          {foundPets.length > 0 ? foundPets.map((pet, idx) => (
            <PetCard key={idx} pet={pet} />
          )) : <p>No found pets reported yet.</p>}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <img src={t.photo} alt={t.name} className="testimonial-photo" />
              <blockquote>"{t.quote}"</blockquote>
              <p className="testimonial-name">- {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-us-section">
        <h2>About Us</h2>
        <p>
          We are dedicated to helping lost pets find their way back home by providing a trustworthy platform 
          for reporting missing and found animals. Our mission is to reunite pets with their families 
          quickly and safely.
        </p>
      </section>
    </div>
  )
}

export default LandingPage
