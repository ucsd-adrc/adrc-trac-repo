import React from 'react';

interface LongitudinalProps {
}

export function Longitudinal(props: LongitudinalProps) {
  return (
    <div className="p-4 w-2/3">
      <h2 className="font-bold text-lg mb-4">Longitud Consent Version</h2>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Signed Date:</label>
        <div className="w-full md:w-2/3 lg:w-3/4">
          <input type="text" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" />
        </div>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Signed Consent:</label>
        {/* Add the appropriate input or textarea for the signed consent */}
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Autopsy:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the autopsy dropdown */}
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">MRI:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the MRI dropdown */}
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">LP:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the LP dropdown */}
        </select>
      </div>
    </div>
  );
}
