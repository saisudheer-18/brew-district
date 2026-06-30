import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../../validations/authSchema.js';
import { loginUser } from '../../../services/authService.js';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/authSlice.js';
import toast from 'react-hot-toast';
import Button from '../../../components/ui/Button.jsx';
import Input from '../../../components/ui/Input.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values) {
    try {
      const result = await loginUser(values);
      dispatch(loginSuccess(result));
      toast.success('Welcome back to Brew District');
      navigate('/');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
                className="mx-auto h-20 w-auto"
                src="/images/Main Logo.png"
                alt="Brew District"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                Sign in to your account
            </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                    label="Email address"
                    type="email"
                    placeholder="hello@brewdistrict.com"
                    error={errors.email?.message}
                    {...register('email')}
                />
                <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    {...register('password')}
                />

                <div className="flex items-center justify-end text-sm">
                    <a href="#" className="font-semibold text-brand-600 hover:text-brand-500">
                        Forgot password?
                    </a>
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? 'Signing in…' : 'Sign in'}
                </Button>
            </form>

            <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="bg-white px-2 text-gray-500">Or continue with</span>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                        Google
                    </Button>
                    <Button variant="outline" className="w-full">
                        Facebook
                    </Button>
                </div>
            </div>

            <p className="mt-10 text-center text-sm text-gray-500">
                Not a member?{' '}
                <Link to="/register" className="font-semibold leading-6 text-brand-600 hover:text-brand-500">
                    Create an account
                </Link>
            </p>
        </div>
    </div>
  );
}
