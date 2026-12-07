import Link from 'next/link';
import React from 'react';
import Button from '../components/button/Button';

function Custom404() {
  return (
    <div className="flex flex-col p-6 text-center justify-center items-center h-screen bg-midnight">
      <span className="winter-eyebrow mb-4">Error 404</span>
      <h1 className="text-9xl font-bold mb-2 text-glacier sm:text-7xl sm:mb-1">
        404
      </h1>
      <h3 className="text-3xl font-medium text-snow sm:text-xl">Not Found</h3>
      <p className="text-lg text-snow-mist mt-4 max-w-md sm:text-sm">
        The resource requested could not be found on this server!
      </p>
      <div className="mt-8">
        <Link href="/">
          <a className="inline-flex rounded-full">
            <Button>
              <span>Back to Home</span>
            </Button>
          </a>
        </Link>
      </div>
    </div>
  );
}

export default Custom404;
