export const validate = {
  required: (value) => (!value || !value.trim() ? 'This field is required.' : null),
  email: (value) => {
    if (!value || !value.trim()) return 'Email is required.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value) ? null : 'Enter a valid email address.';
  },
  phone: (value) => {
    if (!value || !value.trim()) return null; // optional
    const re = /^[+\d\s\-()]{7,20}$/;
    return re.test(value) ? null : 'Enter a valid phone number.';
  },
  url: (value) => {
    if (!value || !value.trim()) return null; // optional
    try {
      new URL(value.startsWith('http') ? value : `https://${value}`);
      return null;
    } catch {
      return 'Enter a valid URL.';
    }
  },
};

export function validatePersonal(data) {
  const errors = {};
  const nameErr = validate.required(data.fullName);
  if (nameErr) errors.fullName = nameErr;
  const emailErr = validate.email(data.email);
  if (emailErr) errors.email = emailErr;
  const phoneErr = validate.phone(data.phone);
  if (phoneErr) errors.phone = phoneErr;
  return errors;
}
