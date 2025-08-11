// import { Form } from 'react-router';
import type { Route } from './+types';

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const errors: Record<string, string> = {};

  Object.entries(data).forEach(([key, value]) => {
    if (!value) {
      errors[key] = `${key} is required`;
    }
  });

  return {
    message: 'Form submitted successfully',
    data,
    error: Object.keys(errors).length ? errors : null,
  };
}

export default function ContactPage({ actionData }: Route.ComponentProps) {
  const errors = actionData?.error;

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900">
      <h1 className="text-3xl font-bold text-white mb-2">Contact Me</h1>

      {actionData?.message && errors == null && (
        <p className="mb-6 bg-green-700 p-4">{actionData.message}</p>
      )}

      <form method="post" className="space-y-6" action="https://formspree.io/f/mldlzekq">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">
            Full Name
          </label>

          <input
            type="text"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            id="name"
            name="name"
          />
          {errors?.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300">
            Email
          </label>

          <input
            type="email"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            id="email"
            name="email"
          />
          {errors?.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300">
            Subject
          </label>

          <input
            type="text"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            id="subject"
            name="subject"
          />
          {errors?.subject && <p className="text-red-400 text-sm mt-1">{errors.subject}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300">
            Message
          </label>

          <textarea
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            id="message"
            name="message"
          />
          {errors?.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
        </div>

        <button className="cursor-pointer w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-800">
          Send message
        </button>
      </form>
    </div>
  );
}
