import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="mt-auto px-6 pb-8 pt-10">
      <h1 className="text-[28px] font-medium leading-tight text-popx-dark">
        Welcome to PopX
      </h1>
      <p className="mt-2 max-w-[260px] text-[15px] leading-snug text-[#1D2226]/60">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div className="mt-6 space-y-3">
        <Button variant="primary" fullWidth onClick={() => navigate('/signup')}>
          Create Account
        </Button>
        <Button variant="secondary" fullWidth onClick={() => navigate('/login')}>
          Already Registered? Login
        </Button>
      </div>
    </div>
  )
}

export default LandingPage
