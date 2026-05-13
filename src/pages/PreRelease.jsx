import React from 'react';

function PreRelease() {
  return (
    <section className="pre-release-page px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Pre-Release Program</h1>
      <p className="mb-6">
        Join our pre-release program to get early access to upcoming features
        and provide feedback directly to our development team.
      </p>

      {/* Example: Sign-up form */}
      <form className="max-w-md space-y-4">
        <label className="block">
          <span>Email address</span>
          <input
            type="emals src/pages
il"
            required
            className="mt-1 block w-full border rounded px-3 py-2"
            placeholder="you@example.com"
          />
        </label>
        <button
          type="submit"
          className="bg-teal-600 text-white px-4 py-2 rounded"
        >
          Join Pre-Release
        </button>
      </form>
    </section>
  );
}

export default PreRelease;
