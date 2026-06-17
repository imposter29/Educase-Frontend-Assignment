import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isEmailValid = emailRegex.test(email.trim())
  const isValid = isEmailValid && password.trim() !== ''
  const showEmailError = touched && email.trim() !== '' && !isEmailValid

  const handleLogin = () => {
    if (isValid) {
      navigate('/profile')
    }
  }

  return (
    <div className="px-6 pt-12">
      <h1 className="max-w-[220px] text-[28px] font-medium leading-tight text-popx-dark">
        Signin to your PopX account
      </h1>
      <p className="mt-3 max-w-[270px] text-[15px] leading-snug text-[#1D2226]/60">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form className="mt-7" onSubmit={(e) => e.preventDefault()}>
        <InputField
          name="email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Enter email address"
        />
        {showEmailError && (
          <p className="-mt-2 mb-3 text-[13px] text-red-500">
            Please enter a valid email address
          </p>
        )}
        <InputField
          name="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        <Button
          variant={isValid ? 'primary' : 'disabled'}
          type="submit"
          fullWidth
          onClick={handleLogin}
        >
          Login
        </Button>
      </form>
    </div>
  )
}

export default LoginPage
