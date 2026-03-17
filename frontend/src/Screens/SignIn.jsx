import {useState} from 'react'
import {useDispatch} from 'react-redux';
import {Link, useNavigate} from 'react-router-dom';

function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login Attempt', { email, password})
  }

  return (
    <div>
        <h2>Sign In</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <Link to="/signup">Don't have an account? Sign Up</Link>
            <button type="submit" className="btn btn-primary">
                Sign In
            </button>
        </form>
    </div>
  )
}

export default SignIn
