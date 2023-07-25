import Titlebar from "../titlebar";

function SearchBar() {
  return (
    <search className="flex space-x-5 items-center">
      <h3>Find:</h3>
      <input
        type="text"
        name="query"
        id="searchInput"
        aria-label="search bar input"
        className="rounded-lg p-2"
      />
    </search>
  );
}

function ContactsTable() {
  return (
    <div className="bg-white">
      <div className="flex">
        <table className="text-left table-fixed w-full">
          <thead>
            <tr>
              <th scope="col" className="px-2 border-l-2 w-1/">
                Name
              </th>
              <th scope="col" className="px-2 border-l-2 w-1/">
                Organization
              </th>
              <th scope="col" className="px-2 border-l-2 w-1/">
                Telephone
              </th>
              <th scope="col" className="px-2 border-l-2 w-1/">
                Email
              </th>
            </tr>
          </thead>
        </table>
      </div>
    </div>
  );
}

export default function Staff() {
  return (
    <main>
      <Titlebar currPage="Staff" />
      <div className="m-5 space-y-5">
        <SearchBar />
        <ContactsTable />
      </div>
    </main>
  );
}
