import { supabase } from "./supabase-client.js";

const { data: { session } } = await supabase.auth.getSession();
if (session) location.replace("/index.html");

const form = document.getElementById("register-form");
const errorEl = document.getElementById("error");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";
  submitBtn.disabled = true;
  submitBtn.textContent = "Creating account...";

  const { data, error } = await supabase.auth.signUp({
    email: form.email.value.trim(),
    password: form.password.value,
  });

  if (error) {
    errorEl.textContent = error.message;
    submitBtn.disabled = false;
    submitBtn.textContent = "Create Account";
    return;
  }

  // When email confirmation is disabled, signUp returns a session immediately
  if (data.session) {
    location.replace("/index.html");
  } else {
    // Fallback: email confirmation is still enabled in Supabase dashboard
    errorEl.style.color = "#2a7a2a";
    errorEl.textContent = "Check your email to confirm your account, then sign in.";
    submitBtn.disabled = false;
    submitBtn.textContent = "Create Account";
  }
});
