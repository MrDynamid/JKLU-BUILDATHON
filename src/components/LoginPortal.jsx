import React, { useState, useId } from 'react';
import { Eye, EyeOff, Info, X, ShieldCheck, GraduationCap, AlertCircle } from 'lucide-react';
import campusBg from '../assets/jklu-campus.webp';
import { INITIAL_FACULTY } from '../data/campusData';

function resolveProfileFromEmail(email, accessMode) {
  const cleanEmail = email.trim().toLowerCase();
  const localPart = cleanEmail.split('@')[0] || '';
  const tokens = localPart.split(/[._-]+/).filter(Boolean);

  if (accessMode === 'admin') {
    const formatted = tokens.length
      ? tokens.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      : 'Campus Administrator';
    return {
      username: cleanEmail,
      role: 'admin',
      displayName: tokens.length >= 2 ? formatted : `${formatted} (Admin)`,
      roleLabel: 'Academic Administration',
      email: cleanEmail
    };
  }

  // Try matching real JKLU faculty directory entry by name tokens
  const matchedFaculty = INITIAL_FACULTY.find((f) => {
    const facLower = f.name.toLowerCase();
    return tokens.length > 0 && tokens.every((t) => t.length >= 2 && facLower.includes(t));
  });

  if (matchedFaculty) {
    return {
      username: cleanEmail,
      facultyId: matchedFaculty.id,
      role: 'professor',
      displayName: matchedFaculty.name,
      roleLabel: matchedFaculty.department || 'Department Faculty',
      email: cleanEmail
    };
  }

  const formattedName = tokens.length
    ? tokens.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : 'Faculty Member';

  return {
    username: cleanEmail,
    role: 'professor',
    displayName: formattedName.startsWith('Dr') || formattedName.startsWith('Prof') ? formattedName : `Prof. ${formattedName}`,
    roleLabel: 'Department Faculty',
    email: cleanEmail
  };
}

export function LoginPortal({ onLogin }) {
  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const passwordId = useId();
  const passwordHintId = useId();
  const passwordErrorId = useId();
  const accessGroupId = useId();

  const [accessMode, setAccessMode] = useState('faculty'); // 'faculty' | 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [infoTooltip, setInfoTooltip] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [modalNotice, setModalNotice] = useState(null);

  const validateEmail = (val) => {
    const v = val.trim().toLowerCase();
    if (!v) return 'Enter your institutional email address (e.g., name@jklu.edu.in).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address in the format you@jklu.edu.in.';
    if (!v.endsWith('@jklu.edu.in')) return 'Use your official @jklu.edu.in university email address.';
    return '';
  };

  const validatePassword = (val) => {
    if (!val) return 'Enter your institutional portal password.';
    if (val.length < 6) return 'Password must be at least 6 characters long.';
    return '';
  };

  const emailError = (touched.email || attemptedSubmit) ? validateEmail(email) : '';
  const passwordError = (touched.password || attemptedSubmit) ? validatePassword(password) : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    if (eErr || pErr) {
      if (eErr) {
        document.getElementById(emailId)?.focus();
      } else {
        document.getElementById(passwordId)?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLogin(resolveProfileFromEmail(email, accessMode));
    }, 350);
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden flex flex-col justify-between bg-slate-100 font-sans text-slate-900">
      {/* JKLU Campus Background Image with Light Translucent Wash */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={campusBg}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/45 to-slate-100/65" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-10 w-full px-4 py-3 sm:px-12 sm:py-4 border-b border-white/70 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xs sm:text-sm shadow-xs shrink-0">
              VS
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight leading-none truncate">
                JKLU VenueSense
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                JK Lakshmipat University · Scheduling Portal
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full shrink-0">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500" />
            <span className="hidden xs:inline sm:inline">Session 2026–27</span>
            <span className="xs:hidden sm:hidden">2026–27</span>
          </span>
        </div>
      </header>

      {/* Main Content (Login card first on mobile, side-by-side on desktop) */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-10 py-5 sm:py-10 flex-1 flex flex-col lg:flex-row items-stretch lg:items-center justify-center lg:justify-between gap-6 sm:gap-8 lg:gap-16">
        {/* Overview Column */}
        <div className="order-2 lg:order-1 flex-1 max-w-xl mx-auto lg:mx-0 w-full text-left space-y-3.5 sm:space-y-5 bg-white/85 backdrop-blur-md rounded-2xl border border-white/90 p-5 sm:p-7 shadow-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] sm:text-xs font-semibold text-blue-800">
            <span>Unified Campus Scheduling &amp; Venue Allocation</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.14] tracking-tight text-slate-900">
            Timetable Governance &amp; Room Intelligence
          </h1>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            Sign in with your institutional JKLU account to view 1st, 3rd, 5th &amp; 7th semester timetables, check live room occupancy, monitor faculty load, or prepare clash-free schedules from Excel workbooks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-0.5">
            <div className="p-3 sm:p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Faculty Portal Access</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                Upload personal Excel sheets (.xlsx/.csv), inspect J1/J2 split labs, and book open venues.
              </p>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Admin Control Access</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                Manage room release queues, faculty unavailability locks, and multi-year master generation.
              </p>
            </div>
          </div>
        </div>

        {/* Login Card (Renders above fold on mobile) */}
        <div className="order-1 lg:order-2 w-full max-w-[430px] mx-auto lg:mx-0 shrink-0">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/90 p-5 sm:p-8 text-slate-800">
            <div className="mb-4 sm:mb-5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Institutional Sign In
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Select your portal view and authenticate with your JKLU credentials.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
              {/* Two Explicit Access Modes: Faculty View vs Admin View */}
              <fieldset aria-labelledby={accessGroupId} className="space-y-1.5">
                <legend id={accessGroupId} className="block text-xs font-semibold text-slate-700">
                  Portal Access Level
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  <label
                    className={`min-h-[44px] flex items-center justify-center sm:justify-start gap-2 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                      accessMode === 'faculty'
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="accessMode"
                      value="faculty"
                      checked={accessMode === 'faculty'}
                      onChange={() => setAccessMode('faculty')}
                      className="accent-blue-600 shrink-0"
                    />
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    <span>Faculty View</span>
                  </label>

                  <label
                    className={`min-h-[44px] flex items-center justify-center sm:justify-start gap-2 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                      accessMode === 'admin'
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="accessMode"
                      value="admin"
                      checked={accessMode === 'admin'}
                      onChange={() => setAccessMode('admin')}
                      className="accent-blue-600 shrink-0"
                    />
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Admin View</span>
                  </label>
                </div>
              </fieldset>

              {/* Institutional Email */}
              <div className="space-y-1">
                <label htmlFor={emailId} className="block text-xs font-semibold text-slate-700">
                  JKLU Email Address <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <span id={emailHintId} className="block text-[11px] text-slate-500">
                  Format: {accessMode === 'admin' ? 'coordinator@jklu.edu.in' : 'yourname@jklu.edu.in'}
                </span>
                <input
                  type="email"
                  id={emailId}
                  name="email"
                  autoComplete="username"
                  spellCheck={false}
                  autoCapitalize="none"
                  enterKeyHint="next"
                  required
                  aria-invalid={emailError ? 'true' : 'false'}
                  aria-describedby={emailError ? `${emailHintId} ${emailErrorId}` : emailHintId}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                  placeholder={accessMode === 'admin' ? 'registrar@jklu.edu.in' : 'devika.kataria@jklu.edu.in'}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:ring-2 focus:outline-hidden text-slate-900 bg-white transition-colors ${
                    emailError
                      ? 'border-red-500 bg-red-50/30 focus:border-red-600 focus:ring-red-100'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {emailError && (
                  <div id={emailErrorId} role="status" className="flex items-start gap-1.5 text-[11px] text-red-700 font-medium pt-0.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Error: {emailError}</span>
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={passwordId} className="font-semibold text-slate-700">
                    Password <span aria-hidden="true" className="text-red-600">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setModalNotice({
                        title: 'Password Recovery',
                        message:
                          'Contact JKLU IT Services or use Google Workspace SSO recovery for your @jklu.edu.in account.'
                      })
                    }
                    className="text-blue-600 hover:text-blue-700 hover:underline text-[11px] font-semibold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <span id={passwordHintId} className="block text-[11px] text-slate-500">
                  Minimum 6 characters required
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id={passwordId}
                    name="password"
                    autoComplete="current-password"
                    minLength={6}
                    enterKeyHint="done"
                    required
                    aria-invalid={passwordError ? 'true' : 'false'}
                    aria-describedby={passwordError ? `${passwordHintId} ${passwordErrorId}` : passwordHintId}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                    placeholder="Enter your password"
                    className={`w-full pl-3.5 pr-10 py-2.5 text-sm rounded-xl border focus:ring-2 focus:outline-hidden text-slate-900 bg-white transition-colors ${
                      passwordError
                        ? 'border-red-500 bg-red-50/30 focus:border-red-600 focus:ring-red-100'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {passwordError && (
                  <div id={passwordErrorId} role="status" className="flex items-start gap-1.5 text-[11px] text-red-700 font-medium pt-0.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Error: {passwordError}</span>
                  </div>
                )}
              </div>

              {/* Keep Me Signed In */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={keepSignedIn}
                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-blue-600 cursor-pointer"
                  />
                  <span>Keep me signed in</span>
                </label>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setInfoTooltip(!infoTooltip)}
                    aria-label="Sign-in session information"
                    className="text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {infoTooltip && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 bg-white border border-slate-200 text-slate-700 text-[11px] rounded-xl shadow-lg z-30 leading-snug">
                      Retains session state on this browser. Leave unchecked on shared lab terminals.
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In to {accessMode === 'admin' ? 'Admin View' : 'Faculty View'}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Light Institutional Footer */}
      <footer className="relative z-10 w-full px-6 sm:px-12 py-3.5 bg-white/85 backdrop-blur-md border-t border-slate-200 text-[11px] sm:text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>JK Lakshmipat University · VenueSense Academic Platform</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() =>
                setModalNotice({
                  title: 'Terms of Use',
                  message:
                    'Campus scheduling and room allocations follow the JKLU Academic Governance Policy 2026–2027.'
                })
              }
              className="hover:text-slate-900 cursor-pointer"
            >
              Terms of Use
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() =>
                setModalNotice({
                  title: 'Privacy Notice',
                  message:
                    'Authentication tokens stay scoped to your university session in browser storage.'
                })
              }
              className="hover:text-slate-900 cursor-pointer"
            >
              Privacy Notice
            </button>
          </div>
        </div>
      </footer>

      {modalNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 text-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="font-bold text-base text-slate-900">{modalNotice.title}</h4>
              <button
                type="button"
                onClick={() => setModalNotice(null)}
                aria-label="Close modal"
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{modalNotice.message}</p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalNotice(null)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
