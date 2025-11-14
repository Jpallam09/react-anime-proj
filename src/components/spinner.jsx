import React from "react";

const Spinner = () => {
  return (
    <div role="status" className="flex justify-center items-center">
      <svg
        aria-hidden="true"
        className="w-10 h-10 animate-spin text-gray-300 dark:text-gray-600"
        viewBox="0 0 100 101"
        xmlns="http://www.w3.org/2000/svg">
        <path
          className="text-gray-200 dark:text-gray-700"
          d="M100 50.59C100 78.2 77.61 100.59 50 100.59C22.38 100.59 0 78.2 0 50.59C0 22.97 22.38 0.59 50 0.59C77.61 0.59 100 22.97 100 50.59Z"
          fill="currentColor"
        />
        <path
          className="text-yellow-400"
          d="M93.97 39.04C96.39 38.4 97.86 35.91 97 33.55C95.29 28.82 92.87 24.37 89.82 20.35C85.85 15.12 80.88 10.72 75.21 7.41C69.54 4.1 63.27 1.94 56.77 1.05C51.77 0.37 46.69 0.44 41.73 1.27C39.26 1.69 37.81 4.19 38.45 6.62C39.08 9.05 41.57 10.47 44.05 10.11C47.85 9.55 51.71 9.53 55.54 10.05C60.86 10.78 65.99 12.54 70.63 15.26C75.27 17.96 79.33 21.56 82.58 25.84C84.92 28.91 86.8 32.29 88.18 35.87C89.08 38.21 91.54 39.68 93.97 39.04Z"
          fill="currentColor"
        />
      </svg>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
