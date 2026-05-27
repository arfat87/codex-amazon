import * as yup from 'yup';

export const emailSchema = yup.string().email('Enter a valid email').required('Email is required');
export const passwordSchema = yup.string().min(8, 'Use at least 8 characters').required('Password is required');

export const signInSchema = yup.object({
  email: emailSchema,
  password: passwordSchema
});

export const registerSchema = yup.object({
  name: yup.string().min(2, 'Name is too short').required('Name is required'),
  email: emailSchema,
  password: passwordSchema.matches(/[A-Z]/, 'Include one uppercase letter').matches(/\d/, 'Include one number')
});

export const addressSchema = yup.object({
  fullName: yup.string().required('Full name is required'),
  phone: yup.string().matches(/^[0-9]{10}$/, 'Enter a 10 digit phone number').required('Phone is required'),
  pinCode: yup.string().matches(/^[0-9]{6}$/, 'Enter a 6 digit PIN code').required('PIN code is required'),
  line1: yup.string().required('House or flat number is required'),
  area: yup.string().required('Area is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  country: yup.string().required('Country is required')
});
