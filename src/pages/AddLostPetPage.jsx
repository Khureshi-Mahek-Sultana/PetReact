import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddLostPetPage.css'

const dogBreeds = ['Labrador', 'Beagle', 'German Shepherd', 'Bulldog']
const catBreeds = ['Persian', 'Siamese', 'Maine Coon', 'Bengal']
const colors = ['Black', 'White', 'Brown', 'Golden', 'Gray', 'Other']
const sizes = ['Small', 'Medium', 'Large', 'Other']
const genders = ['Male', 'Female']

const AddLostPetPage = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    petType: '',
    breed: '',
    color: '',
    customColor: '',
    size: '',
    customSize: '',
    gender: '',
    dateLost: '',
    location: '',
    description: '',
    image: null,
    uniqueId: '',
    contactNumber: ''
  })

  // Conditional breed options based on petType
  const breeds = formData.petType === 'Dog' ? dogBreeds
                 : formData.petType === 'Cat' ? catBreeds
                 : []

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'image') {
      setFormData(prev => ({ ...prev, image: files[0] }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  // Validate mandatory fields and contact number
  const validateForm = () => {
    const mandatoryFields = ['name', 'petType', 'breed', 'color', 'size', 'gender', 'dateLost', 'location', 'description', 'contactNumber']
    for (const field of mandatoryFields) {
      if (!formData[field] || (field === 'color' && formData.color === 'Other' && !formData.customColor.trim()) || (field === 'size' && formData.size === 'Other' && !formData.customSize.trim())) {
        alert('Please fill all mandatory fields properly.')
        return false
      }
    }
    // Validate contact number: exactly 10 digits
    const contactRegex = /^\d{10}$/
    if (!contactRegex.test(formData.contactNumber)) {
      alert('Contact Number must be exactly 10 digits.')
      return false
    }
    return true
  }

  // Convert image file to base64 for storage
  const getBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = error => reject(error)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    let imageBase64 = ''
    if (formData.image) {
      try {
        imageBase64 = await getBase64(formData.image)
      } catch {
        alert('Failed to read the uploaded image.')
        return
      }
    }

    const lostPets = JSON.parse(localStorage.getItem('lostPets')) || []

    const newPet = {
      name: formData.name,
      petType: formData.petType,
      breed: formData.breed,
      color: formData.color === 'Other' ? formData.customColor : formData.color,
      size: formData.size === 'Other' ? formData.customSize : formData.size,
      gender: formData.gender,
      dateLost: formData.dateLost,
      location: formData.location,
      description: formData.description,
      image: imageBase64,
      uniqueId: formData.uniqueId,
      contactNumber: formData.contactNumber
    }

    lostPets.unshift(newPet) // Add new pet at start for recent first
    localStorage.setItem('lostPets', JSON.stringify(lostPets))

    // Redirect back to home
    navigate('/')
  }

  return (
    <div className="add-lost-pet-page">
      <h2>Report a Lost Pet</h2>
      <form onSubmit={handleSubmit} className="pet-form">
        <label>
          Pet Name*:
          <input
            type="text"
            name="name"
            placeholder="Enter pet name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Pet Type*:
          <select name="petType" value={formData.petType} onChange={handleChange} required>
            <option value="">-- Select Pet Type --</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
          </select>
        </label>

        {formData.petType && (
          <label>
            Breed*:
            <select name="breed" value={formData.breed} onChange={handleChange} required>
              <option value="">-- Select Breed --</option>
              {breeds.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </label>
        )}

        <label>
          Color*:
          <select name="color" value={formData.color} onChange={handleChange} required>
            <option value="">-- Select Color --</option>
            {colors.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        {formData.color === 'Other' && (
          <label>
            Custom Color*:
            <input
              type="text"
              name="customColor"
              placeholder="Enter custom color"
              value={formData.customColor}
              onChange={handleChange}
              required={formData.color === 'Other'}
            />
          </label>
        )}

        <label>
          Size*:
          <select name="size" value={formData.size} onChange={handleChange} required>
            <option value="">-- Select Size --</option>
            {sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>

        {formData.size === 'Other' && (
          <label>
            Custom Size*:
            <input
              type="text"
              name="customSize"
              placeholder="Enter custom size description"
              value={formData.customSize}
              onChange={handleChange}
              required={formData.size === 'Other'}
            />
          </label>
        )}

        <label>
          Gender*:
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">-- Select Gender --</option>
            {genders.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>

        <label>
          Date Lost*:
          <input
            type="date"
            name="dateLost"
            value={formData.dateLost}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Lost Location*:
          <input
            type="text"
            name="location"
            placeholder="Enter location where lost"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Description*:
          <textarea
            name="description"
            placeholder="Enter description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        <label>
          Upload Image:
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />
        </label>

        <label>
          Unique Pet Identifier (Tag/Microchip ID):
          <input
            type="number"
            name="uniqueId"
            placeholder="Optional"
            value={formData.uniqueId}
            onChange={handleChange}
            min="0"
          />
        </label>

        <label>
          Contact Number*:
          <input
            type="text"
            name="contactNumber"
            placeholder="10 digit contact number"
            value={formData.contactNumber}
            onChange={handleChange}
            maxLength="10"
            required
          />
        </label>

        <button type="submit" className="btn-submit">Submit</button>
      </form>
    </div>
  )
}

export default AddLostPetPage
