import React, { useState } from 'react';
import { motion, resolveElements } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const LedgerForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    referralCode: ''
  });
  const [loginData, setLoginData] = useState({ uidOrEmail: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (isLogin) {
      setLoginData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
      if (type === 'checkbox') setRememberMe(checked);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (isLogin) {
      const role = localStorage.getItem('role') || 'user';
      console.log('Login Submitted:', { ...loginData, rememberMe, role });
      localStorage.setItem('role', role)
      setIsLoading(false);
      if (role === 'admin') {
        navigate('/ledgerpage')
      } else {
        navigate('/connect')
      }

    } else {
      console.log('Signup Submitted:', formData);
      setIsLoading(false)
      alert('Account created successfully! You can now log in.');

    }

  };

  const inputVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.4 } })
  };

  const buttonVariants = {
    hover: { scale: 1.02, y: -1 },
    tap: { scale: 0.98 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div
      className="fixed lg:mt-10 inset-0 bg-gradient-to-r from-purple-100 via-indigo-50 to-violet-100 flex items-center justify-center p-4 overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-200/20 via-indigo-300/10 to-violet-200/20"
      />
      <motion.div
        className="absolute -top-32 -left-32 w-64 h-64 bg-purple-300 rounded-full mix-blend-soft-light blur-xl opacity-30"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-64 h-64 bg-violet-300 rounded-full mix-blend-soft-light blur-xl opacity-30"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl opacity-20"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="bg-gradient-to-br from-purple-50/90 via-indigo-50/90 to-violet-50/90 backdrop-blur-xl rounded-2xl border border-purple-200/50 p-6 shadow-2xl"
          whileHover={{ scale: 1.005 }}
          transition={{ duration: 0.2 }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="text-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="w-12 h-12 mx-auto bg-gradient-to-r from-purple-400 to-violet-400 rounded-xl flex items-center justify-center mb-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isLogin ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7m10 0a2 2 0 00-2-2H9a2 2 0 00-2 2m10 0V5a2 2 0 00-2-2H9a2 2 0 00-2 2v2m0 0V5a2 2 0 012-2h10a2 2 0 012 2v2m-6 6h.01" />
                )}
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-slate-800 mb-1">
              {isLogin ? 'Welcome back' : 'Create Account'}
            </h1>
            <p className="text-slate-600 text-sm">{isLogin ? 'Enter your details' : 'Join us today'}</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <motion.div variants={inputVariants} custom={0}>
                  <label className="sr-only">Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">👤</span>
                      </div>
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </motion.div>

                <motion.div variants={inputVariants} custom={1}>
                  <label className="sr-only">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </motion.div>

                <motion.div variants={inputVariants} custom={2}>
                  <label className="sr-only">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </motion.div>

                <motion.div variants={inputVariants} custom={3}>
                  <label className="sr-only">Referral Code</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      name="referralCode"
                      value={formData.referralCode}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                      placeholder="Enter referral code"
                    />
                  </div>
                </motion.div>
              </>
            )}

            {isLogin && (
              <>
                <motion.div variants={inputVariants} custom={1}>
                  <label className="sr-only">UID or Email</label>
                  <input
                    type="text"
                    name="uidOrEmail"
                    value={loginData.uidOrEmail}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                    placeholder="UID or email"
                    required
                  />
                </motion.div>

                <motion.div variants={inputVariants} custom={2}>
                  <label className="sr-only">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-white/60 border border-purple-200 rounded-lg text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/30 transition-colors duration-200 text-sm"
                    placeholder="Password"
                    required
                  />
                </motion.div>

                <motion.div className="flex items-center justify-between" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-purple-400 focus:ring-purple-500 border-purple-300 rounded"
                    />
                    <span className="ml-2">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-purple-500 hover:text-purple-600 transition-colors">Forgot?</a>
                </motion.div>
              </>
            )}

            <motion.div className="text-right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-400 to-violet-400 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                {isLoading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </motion.div>
                ) : (
                  isLogin ? 'Sign in' : '+ Create Account'
                )}
              </motion.button>
            </motion.div>
          </form>

          <motion.div className="mt-6 text-center pt-4 border-t border-purple-200" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <p className="text-sm text-slate-600">
              {isLogin ? 'No account?' : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-500 font-medium hover:text-purple-600 transition-colors"
              >
                {isLogin ? 'Create one' : 'Sign in'}
              </button>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LedgerForm;