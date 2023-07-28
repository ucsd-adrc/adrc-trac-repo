import Navigator from "../../(components)/navigator";
import Titlebar from "../../(components)/titlebar";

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

function Page1() {
  return (
    <section className="flex m-5 h-40 bg-white">
      <div className="flex-1 self-center text-center">Page 1 Content</div>
    </section>
  );
}

function Page2() {
  return (
    <section className="flex m-5 h-40 bg-slate-400 text-white">
      <div className="flex-1 self-center text-center">Page 2 Content</div>
    </section>
  );
}

export default function Staff() {
  const tabMappings = {
    Page1: <Page1 />,
    Page2: <Page2 />,
  } as const;
  type ALLOWED_TABS = keyof typeof tabMappings;

  return (
    <main>
      <Titlebar currPage="Professional Contacts" />
      <Navigator<ALLOWED_TABS> defaultTab={"Page1"} tabMappings={tabMappings} />
      <div className="m-5 space-y-5">
        <SearchBar />
        <ContactsTable />
      </div>
    </main>
  );
}
