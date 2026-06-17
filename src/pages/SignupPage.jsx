import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'

function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  })
  const [emailTouched, setEmailTouched] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isEmailValid = emailRegex.test(form.email.trim())
  const showEmailError = emailTouched && form.email.trim() !== '' && !isEmailValid

  const isValid =
    form.fullName.trim() &&
    form.phone.trim() &&
    isEmailValid &&
    form.password.trim()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isValid) {
      navigate('/profile')
    }
  }

  return (
    <div className="flex flex-1 flex-col px-6 pb-8 pt-9">
      <h1 className="max-w-[200px] text-[28px] font-medium leading-tight text-popx-dark">
        Create your PopX account
      </h1>

      <form className="mt-6 flex flex-1 flex-col" onSubmit={handleSubmit}>
        <InputField
          name="fullName"
          label="Full Name"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />
        <InputField
          name="phone"
          label="Phone number"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />
        <InputField
          name="email"
          label="Email address"
          type="email"
          value={form.email}
          onChange={handleChange}
          onBlur={() => setEmailTouched(true)}
          placeholder="Enter email address"
          required
        />
        {showEmailError && (
          <p className="-mt-3 mb-3 text-[13px] text-red-500">
            Please enter a valid email address
          </p>
        )}
        <InputField
          name="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
          required
        />
        <InputField
          name="company"
          label="Company name"
          value={form.company}
          onChange={handleChange}
          placeholder="Enter company name"
        />

        <div className="mb-6">
          <p className="mb-2 text-[15px] font-medium text-popx-dark">
            Are you an Agency?<span className="text-red-500">*</span>
          </p>
          <div className="flex gap-6">
            {['yes', 'no'].map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="isAgency"
                  value={option}
                  checked={form.isAgency === option}
                  onChange={handleChange}
                  className="h-[18px] w-[18px] accent-popx-purple"
                />
                <span className="text-sm capitalize text-popx-dark">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <Button
            variant={isValid ? 'primary' : 'disabled'}
            type="submit"
            fullWidth
          >
            Create Account
          </Button>
        </div>
      </form>
    </div>
  )
}

export default SignupPage
