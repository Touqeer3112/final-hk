// 'use client';

// import React, { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { Button } from '@/components/ui/Button';
// import { Input } from '@/components/ui/Input';
// import { Card } from '@/components/ui/Card';
// import { Loader2 } from 'lucide-react';
// import { useAuth } from '@/context/AuthContext';
// import { mutator } from '@/lib/api'; 
// import { useRouter } from 'next/navigation';
// import { User, LoginCredentials, RegisterCredentials } from '@/types'; // ← Remove AuthResponse

// interface AuthFormProps {
//   type: 'login' | 'register';
// }

// export function AuthForm({ type }: AuthFormProps) {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     phone: '',
//     gender: 'prefer-not-to-say' as const,
//     languagePreference: 'en' as const
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const { login } = useAuth();
//   const router = useRouter();

//   const isLogin = type === 'login';
//   const endpoint = isLogin ? '/auth/login' : '/auth/register';
//   const formTitle = isLogin ? 'Login to HealthMate' : 'Create an Account';
//   const buttonText = isLogin ? 'Sign In' : 'Sign Up';

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     try {
//       console.log('🚀 Form submission started...');
      
//       // Prepare payload based on form type
//       let payload: LoginCredentials | RegisterCredentials;
      
//       if (isLogin) {
//         payload = {
//           email: formData.email,
//           password: formData.password
//         };
//       } else {
//         payload = {
//           name: formData.name,
//           email: formData.email,
//           password: formData.password,
//           phone: formData.phone || undefined,
//           gender: formData.gender,
//           languagePreference: formData.languagePreference
//         };
//       }

//       console.log('📤 Sending request to:', endpoint, payload);

//       // FIX: Use authMutator instead of mutator
//       const response = await mutator(endpoint, payload, 'POST');
      
//       console.log('✅ API Response:', response);
      
//       if (response.token && response.user) {
//         console.log('🔐 Calling login function...');
//         // On success, call the AuthContext login function
//         login(response.token, response.user);
//         console.log('🎉 Login function completed - should redirect now');
//       } else {
//         console.error('❌ Invalid response structure:', response);
//         throw new Error('Invalid response from server');
//       }
//     } catch (err: any) {
//       console.error('💥 Auth error:', err);
      
//       // Handle different error formats from backend
//       if (err.info?.errors) {
//         const firstError = err.info.errors[0];
//         setError(firstError.msg || 'Validation failed');
//       } else if (err.info?.message) {
//         setError(err.info.message);
//       } else if (err.message) {
//         setError(err.message);
//       } else {
//         setError('An unexpected error occurred. Please try again.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Card className="w-full max-w-md p-8 shadow-2xl">
//       <div className="flex justify-center mb-6">
//         <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
//           🏥
//         </div>
//         <h1 className="text-3xl font-extrabold text-primary ml-2">HealthMate</h1>
//       </div>
      
//       <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">{formTitle}</h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {error && (
//           <div className="p-3 text-sm text-center text-red-700 bg-red-50 border border-red-200 rounded-lg">
//             {error}
//           </div>
//         )}

//         {!isLogin && (
//           <div className="space-y-4">
//             <Input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               disabled={isLoading}
//             />
            
//             <Input
//               type="tel"
//               name="phone"
//               placeholder="Phone Number (optional)"
//               value={formData.phone}
//               onChange={handleChange}
//               disabled={isLoading}
//             />
            
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Gender
//                 </label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleChange}
//                   disabled={isLoading}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
//                 >
//                   <option value="prefer-not-to-say">Prefer not to say</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Language
//                 </label>
//                 <select
//                   name="languagePreference"
//                   value={formData.languagePreference}
//                   onChange={handleChange}
//                   disabled={isLoading}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
//                 >
//                   <option value="en">English</option>
//                   <option value="ur">Urdu</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         )}

//         <Input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           disabled={isLoading}
//         />
        
//         <Input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           disabled={isLoading}
//           minLength={6}
//         />
        
//         <Button 
//           type="submit" 
//           className="w-full" 
//           size="lg" 
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <>
//               <Loader2 className="w-5 h-5 mr-2 animate-spin" />
//               {isLogin ? 'Signing In...' : 'Creating Account...'}
//             </>
//           ) : (
//             buttonText
//           )}
//         </Button>
//       </form>

//       <p className="mt-6 text-center text-sm text-gray-500">
//         {isLogin ? "Don't have an account?" : "Already have an account?"}
//         <Link 
//           href={isLogin ? "/register" : "/login"} 
//           className="ml-1 font-semibold text-primary hover:text-primary-dark transition-colors"
//         >
//           {isLogin ? "Sign Up" : "Sign In"}
//         </Link>
//       </p>
//     </Card>
//   );
// }


'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Loader2, Eye, EyeOff, Mail, Lock, User, Phone, Globe, Heart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { mutator } from '@/lib/api'; 
import { useRouter } from 'next/navigation';
import { User as UserType, LoginCredentials, RegisterCredentials } from '@/types';

interface AuthFormProps {
  type: 'login' | 'register';
}

export function AuthForm({ type }: AuthFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: 'prefer-not-to-say' as const,
    languagePreference: 'en' as const
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const isLogin = type === 'login';
  const endpoint = isLogin ? '/auth/login' : '/auth/register';
  const formTitle = isLogin ? 'Welcome Back' : 'Join HealthMate';
  const subtitle = isLogin ? 'Sign in to continue your health journey' : 'Create your account to get started';
  const buttonText = isLogin ? 'Sign In' : 'Create Account';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      console.log('🚀 Form submission started...');
      
      let payload: LoginCredentials | RegisterCredentials;
      
      if (isLogin) {
        payload = {
          email: formData.email,
          password: formData.password
        };
      } else {
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone || undefined,
          gender: formData.gender,
          languagePreference: formData.languagePreference
        };
      }

      console.log('📤 Sending request to:', endpoint, payload);

      const response = await mutator(endpoint, payload, 'POST');
      
      console.log('✅ API Response:', response);
      
      if (response.token && response.user) {
        console.log('🔐 Calling login function...');
        login(response.token, response.user);
        console.log('🎉 Login function completed - should redirect now');
      } else {
        console.error('❌ Invalid response structure:', response);
        throw new Error('Invalid response from server');
      }
    } catch (err: any) {
      console.error('💥 Auth error:', err);
      
      if (err.info?.errors) {
        const firstError = err.info.errors[0];
        setError(firstError.msg || 'Validation failed');
      } else if (err.info?.message) {
        setError(err.info.message);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-4">
      <Card className="w-full max-w-md p-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              🏥
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent ml-3">
              HealthMate
            </h1>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{formTitle}</h2>
          <p className="text-gray-600 text-sm">{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl flex items-center">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
              {error}
            </div>
          )}

          {/* Registration Fields */}
          {!isLogin && (
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="pl-10 py-6 border-gray-200 focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number (optional)"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="pl-10 py-6 border-gray-200 focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Heart className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  >
                    <option value="prefer-not-to-say">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <select
                    name="languagePreference"
                    value={formData.languagePreference}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  >
                    <option value="en">English</option>
                    <option value="ur">Urdu</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="pl-10 py-6 border-gray-200 focus:border-blue-500 transition-colors"
            />
          </div>
          
          {/* Password Field */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
              minLength={6}
              className="pl-10 pr-10 py-6 border-gray-200 focus:border-blue-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          
          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full py-6 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                {isLogin ? 'Signing In...' : 'Creating Account...'}
              </>
            ) : (
              buttonText
            )}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-sm text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <Link 
              href={isLogin ? "/register" : "/login"} 
              className="ml-1 font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              {isLogin ? "Create one now" : "Sign in here"}
            </Link>
          </p>
        </div>

        {/* Security Note */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-700 text-center flex items-center justify-center">
            <Lock className="w-3 h-3 mr-1" />
            Your health data is securely encrypted and protected
          </p>
        </div>
      </Card>
    </div>
  );
}