import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
  <div className="flex items-center justify-center min-h-screen px-4">
      <div className="max-w-screen-sm text-center">
        <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500">
          404
        </h1>
        <p className="mb-4 text-3xl tracking-tight font-bold">
          Something's missing.
        </p>
        <p className="mb-4 text-lg">
          Sorry, we can't find that page. You'll find lots to explore on the
          home page.
        </p>
        <Link
          to="/"
          className="inline-flex bg-black text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center my-4"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
