import {
  ChevronDoubleLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDoubleRightIcon,
} from "@heroicons/react/24/solid";

import Titlebar from "../titlebar";

function Dashboard() {
  return (
    <div className="p-2 grid grid-cols-4 gap-4 bg-slate-700 text-white">
      <div className="col-span-3 space-y-3">
        <div id="subjectName" className="grid grid-cols-10 gap-1">
          <div className="col-span-1 grid grid-rows-2 gap-1 text-right pr-1">
            <p className="row row-start-2">Name</p>
          </div>
          <div className="col-span-3 grid grid-rows-2 gap-1">
            <label htmlFor="fname" className="col">
              First
            </label>
            <input type="text" name="fname" id="fname" className="col" />
          </div>
          <div className="col-span-2 grid grid-rows-2 gap-1">
            <label htmlFor="mname" className="col">
              Middle
            </label>
            <input type="text" name="mname" id="mname" className="col" />
          </div>
          <div className="col-span-3 grid grid-rows-2 gap-1">
            <label htmlFor="lname" className="col">
              Last
            </label>
            <input type="text" name="lname" id="lname" className="col" />
          </div>
          <div className="col-span-1 grid grid-rows-2 gap-1">
            <label htmlFor="initials" className="col">
              Initials
            </label>
            <input type="text" name="initials" id="initials" className="col" />
          </div>
        </div>
        <div id="subjectSearch" className="grid grid-cols-10 gap-1">
          <label htmlFor="search" className="col text-right pr-1">
            <p>Find</p>
          </label>
          <input type="text" name="search" id="search" className="col-span-9" />
        </div>
      </div>
      <div className="col-span-1 space-y-3">
        <div id="subjectId" className="grid grid-cols-2 gap-1">
          <div className="col-span-1 grid grid-row-2 gap-1">
            <label htmlFor="subjId" className="row">
              Subject ID
            </label>
            <input type="text" name="subjId" id="subjId" className="row" />
          </div>
          <div className="col-span-1 grid grid-row-2 gap-1">
            <label htmlFor="adrcNum" className="row">
              ADRC #
            </label>
            <input type="text" name="adrcNum" id="adrcNum" className="row" />
          </div>
        </div>
        <div id="subjectNavBtn" className="grid grid-cols-4 gap-1 ">
          <button name="first" type="button" className="col">
            <ChevronDoubleLeftIcon className="h-6 w-6" />
          </button>
          <button name="prev" type="button" className="col">
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button name="next" type="button" className="col">
            <ChevronRightIcon className="h-6 w-6" />
          </button>
          <button name="last" type="button" className="col">
            <ChevronDoubleRightIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Subjects() {
  return (
    <main>
      <Titlebar>Subjects</Titlebar>
      <Dashboard />
    </main>
  );
}
