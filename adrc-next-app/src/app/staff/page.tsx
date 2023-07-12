import Title from "../titlebar";

function SearchBar() {
  return (
    <div className="flex space-x-5 items-center">
      <h3>Find:</h3>
      <input
        type="text"
        name="query"
        id="searchInput"
        aria-label="search bar input"
        className="rounded-lg p-2"
      />
    </div>
  );
}

function ContactsTable() {
  return (
    <div className="flex flex-col bg-white">
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="overflow-hidden">
            <table className="text-left">
              <thead>
                <tr>
                  <th scope="col" className="px-2 border-l-2">
                    Name
                  </th>
                  <th scope="col" className="px-2 border-l-2">
                    Organization
                  </th>
                  <th scope="col" className="px-2 border-l-2">
                    Telephone
                  </th>
                  <th scope="col" className="px-2 border-l-2">
                    Email
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className=" whitespace-nowrap font-medium px-2 border-l-2">
                    FirstName, LastName MD, PhD
                  </td>
                  <td className=" whitespace-nowrap font-medium px-2 border-l-2">
                    Scripps Coastal Medical Center Del Mar
                  </td>
                  <td className=" whitespace-nowrap font-medium px-2 border-l-2">
                    (123) 456-7890
                  </td>
                  <td className=" whitespace-nowrap font-medium px-2 border-l-2">
                    abbrevname413@caregivercenter.org
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Staff() {
  return (
    <main className="m-5 space-y-5">
      <Title title="Staff"/>
      <div className="container space-y-5">
        <SearchBar />
        <ContactsTable />
      </div>
    </main>
  );
}
