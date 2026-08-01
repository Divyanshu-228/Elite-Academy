/**
 * ==============================================================
 *  CMS ADMIN LOGIN – VANILLA JS
 *  Frontend interactions only.  No backend, no localStorage.
 *  Ready for future Supabase authentication.
 * ==============================================================
 */

/* =============================================
   DOM REFS
   ============================================= */
const DOM = {
  form: document.getElementById("loginForm"),
  email: document.getElementById("loginEmail"),
  password: document.getElementById("loginPassword"),
  emailError: document.getElementById("emailError"),
  passwordError: document.getElementById("passwordError"),
  toggleBtn: document.getElementById("togglePassword"),
  loginBtn: document.getElementById("loginBtn"),
  btnText: document.querySelector(".btn-text"),
  btnLoader: document.querySelector(".btn-loader"),
  rememberMe: document.getElementById("rememberMe"),
};

/* =============================================
   UTILITY FUNCTIONS
   ============================================= */

/** Clear all error states */
function clearErrors() {
  DOM.email.classList.remove("error");
  DOM.password.classList.remove("error");
  DOM.emailError.textContent = "";
  DOM.passwordError.textContent = "";
}

/** Set error on a field */
function setError(field, errorEl, message) {
  field.classList.add("error");
  errorEl.textContent = message;
}

/** Validate email format */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Validate password (non-empty) */
function isValidPassword(password) {
  return password.trim().length > 0;
}

/** Show loading state on button */
function setLoading(state) {
  if (state) {
    DOM.loginBtn.classList.add("loading");
    DOM.loginBtn.disabled = true;
  } else {
    DOM.loginBtn.classList.remove("loading");
    DOM.loginBtn.disabled = false;
  }
}

/* =============================================
   TOGGLE PASSWORD VISIBILITY
   ============================================= */
function initTogglePassword() {
  DOM.toggleBtn.addEventListener("click", function () {
    const type =
      DOM.password.getAttribute("type") === "password" ? "text" : "password";
    DOM.password.setAttribute("type", type);
    // Update icon (optional: swap to closed eye)
    const icon = this.querySelector(".eye-icon");
    if (type === "text") {
      // Show "closed eye" by overriding the path – we use a simple approach
      icon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
                <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2" />
            `;
      this.setAttribute("aria-label", "Hide password");
    } else {
      icon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
            `;
      this.setAttribute("aria-label", "Show password");
    }
  });
}

/* =============================================
   FORM VALIDATION & SUBMISSION
   ============================================= */
function initFormSubmit() {
  DOM.form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Reset errors
    clearErrors();

    // --- Validate ---
    let hasError = false;

    // Email
    if (!DOM.email.value.trim()) {
      setError(DOM.email, DOM.emailError, "Email address is required.");
      hasError = true;
    } else if (!isValidEmail(DOM.email.value)) {
      setError(
        DOM.email,
        DOM.emailError,
        "Please enter a valid email address.",
      );
      hasError = true;
    }

    // Password
    if (!DOM.password.value.trim()) {
      setError(DOM.password, DOM.passwordError, "Password is required.");
      hasError = true;
    }

    // Stop if errors
    if (hasError) {
      // Focus first error field
      if (DOM.email.classList.contains("error")) {
        DOM.email.focus();
      } else if (DOM.password.classList.contains("error")) {
        DOM.password.focus();
      }
      return;
    }

    // --- Simulate login (frontend only) ---
    setLoading(true);

    // Simulate network delay
    setTimeout(function () {
      // Reset loading state
      setLoading(false);

      // Show a success message (frontend only)
      // In a real app, this would redirect or handle auth.
      alert("✅ Login successful! (Demo — no backend connected)");

      // Optionally: reset form
      // DOM.form.reset();
      // clearErrors();

      // In future: window.location.href = '/dashboard';
    }, 1800);
  });
}

/* =============================================
   KEYBOARD SHORTCUT: Enter to submit
   ============================================= */
function initKeyboardShortcuts() {
  // Already handled by form submit on Enter key.
  // Additional: focus email on page load
  DOM.email.focus();
}

/* =============================================
   REAL-TIME ERROR CLEARING
   ============================================= */
function initLiveErrorClearing() {
  DOM.email.addEventListener("input", function () {
    if (this.classList.contains("error") && this.value.trim()) {
      this.classList.remove("error");
      DOM.emailError.textContent = "";
    }
  });

  DOM.password.addEventListener("input", function () {
    if (this.classList.contains("error") && this.value.trim()) {
      this.classList.remove("error");
      DOM.passwordError.textContent = "";
    }
  });
}

/* =============================================
   REMEMBER ME (placeholder only)
   ============================================= */
function initRememberMe() {
  // No backend – just a UI placeholder.
  // In future, this could store a preference.
  DOM.rememberMe.addEventListener("change", function () {
    console.log("Remember me:", this.checked);
  });
}

/* =============================================
   INITIALIZATION
   ============================================= */
document.addEventListener("DOMContentLoaded", function () {
  initTogglePassword();
  initFormSubmit();
  initKeyboardShortcuts();
  initLiveErrorClearing();
  initRememberMe();

  console.log("✅ CMS Login page initialized (frontend only).");
});

/* =============================================
   EXPOSE FOR FUTURE EXTENSIONS
   ============================================= */
window.cmsLogin = {
  DOM,
  clearErrors,
  setError,
  isValidEmail,
  isValidPassword,
  setLoading,
};
