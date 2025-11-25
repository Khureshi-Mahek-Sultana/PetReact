import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddFoundPetPage.css'

const dogBreeds = ['Labrador', 'Beagle', 'German Shepherd', 'Bulldog']
const catBreeds = ['Persian', 'Siamese', 'Maine Coon', 'Bengal']
const colors = ['Black', 'White', 'Brown', 'Golden', 'Gray', 'Other']

const AddFoundPetPage = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        petType: '',
        breed: '',
        color: '',
        customColor: '',
        foundLocation: '',
        dateFound: '',
        description: '',
        image: null,
    })

    const breeds = formData.petType === 'Dog' ? dogBreeds
        : formData.petType === 'Cat' ? catBreeds
            : []

    const handleChange = (e) => {
        const { name, value, files } = e.target
        if (name === 'image') {
            setFormData(prev => ({ ...prev, image: files[0] }))
        } else {
            setFormData(prev => ({ ...prev, [name]: value }))
        }
    }

    const validateForm = () => {
        const mandatoryFields = ['petType', 'breed', 'color', 'foundLocation', 'dateFound', 'description']
        for (const field of mandatoryFields) {
            if (!formData[field] || (field === 'color' && formData.color === 'Other' && !formData.customColor.trim())) {
                alert('Please fill all mandatory fields properly.')
                return false
            }
        }
        return true
    }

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

        const foundPets = JSON.parse(localStorage.getItem('foundPets')) || []

        const newPet = {
            petType: formData.petType,
            breed: formData.breed,
            color: formData.color === 'Other' ? formData.customColor : formData.color,
            foundLocation: formData.foundLocation,
            dateFound: formData.dateFound,
            description: formData.description,
            image: imageBase64,
        }

        foundPets.unshift(newPet)
        localStorage.setItem('foundPets', JSON.stringify(foundPets))

        navigate('/')
    }

    return (
        <div className="add-found-pet-page">
            <h2>Report a Found Pet</h2>
            <form onSubmit={handleSubmit} className="pet-form">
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
                    Found Location*:
                    <input
                        type="text"
                        name="foundLocation"
                        placeholder="Enter location found"
                        value={formData.foundLocation}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Date Found*:
                    <input
                        type="date"
                        name="dateFound"
                        value={formData.dateFound}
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

                <button type="submit" className="btn-submit">Submit</button>
            </form>
        </div>
    )
}

export default AddFoundPetPage
