export type TrialValues = { name: string; email: string; phone: string; program: string; date: string; experience: string; message: string };
export type TrialErrors = Partial<Record<keyof TrialValues, string>>;

export function validateTrial(values: TrialValues, today = new Date()): TrialErrors {
  const errors: TrialErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  else if (values.name.trim().length < 3) errors.name = "Name looks too short.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  const phone = values.phone.replace(/[\s-]/g, "");
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!/^(\+92|0)3\d{9}$/.test(phone)) errors.phone = "Enter a valid Pakistani mobile number (+92 or 03xx).";
  if (!values.program) errors.program = "Please choose a training program.";
  if (!values.date) errors.date = "Please choose a preferred visit date.";
  else {
    const chosen = new Date(`${values.date}T00:00:00`);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (Number.isNaN(chosen.getTime())) errors.date = "Enter a valid date.";
    else if (chosen < start) errors.date = "Visit date cannot be in the past.";
  }
  if (!values.experience) errors.experience = "Please select your experience level.";
  return errors;
}
