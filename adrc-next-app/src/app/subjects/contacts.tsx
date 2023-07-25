export function Contacts() {
  return (
    <div className="p-20 space-y-5">
      <div className="flex space-x-5">
        <button type="button" title="subjectInfo" className="btn btn-padding">
          Subject
        </button>
        <button type="button" title="informantInfo" className="btn btn-padding">
          Informant
        </button>
        <button type="button" title="kinInfo" className="btn btn-padding">
          Next of Kin
        </button>
      </div>
    </div>
  );
}
