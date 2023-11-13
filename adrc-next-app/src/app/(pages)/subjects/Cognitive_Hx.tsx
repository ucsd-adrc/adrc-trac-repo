// Cognitive_Hx.tsx
import React from 'react';


const TableComponent: React.FC = () => {
      const numRows = 11;
      const numCols = 15;

      const generateTableRows = () => {
        const rows = [];

        for (let i = 1; i <= numRows; i++) {
          const cells = [];

       
            cells.push(
              <td key={i} className="py-2 px-4 border border-black">
                {i}
              </td>
            );
          



          for (let j = 1; j <= numCols; j++) {
            cells.push(
              <td key={j} className="py-2 px-4 border border-black">
                {}
              </td>
            );
          }

          rows.push(<tr key={i}>{cells}</tr>);
        }

        return rows;
      };

    return (
      <div className="max-w-screen-lg mx-auto">
        {/* Table Header */}
        <div className="mb-2 flex text-xs font-semibold justify-center">
          <div className="">Logical Memory</div>
          &nbsp;
          &nbsp;
          &nbsp;
          &nbsp;
          <div className="">Craft Story</div>
        </div>

        <div className="mb-2 flex text-xs font-semibold">
          <div className="flex-1">Ardc visit#</div>
          <div className="flex-1">Date</div>
          <div className="flex-1">MMSE</div>
          <div className="flex-1">MOCA</div>
          <div className="flex-1">DRS</div>
          <div className="flex-1">CDR</div>
          <div className="flex-1">Immed</div>
          <div className="flex-1">Delay</div>
          <div className="flex-1">Immed</div>
          <div className="flex-1">Delay</div>
          <div className="flex-1">Subjective Complaint</div>
          <div className="flex-1">Clinical Impression</div>
          <div className="flex-1">ADRC Diagnosis</div>
          <div className="flex-1">Source Protocol</div>
          <div className="flex-1">Comment</div>
        </div>


        {/* Table Body */}
        <table className="min-w-full bg-white border border-black">
          <tbody>{generateTableRows()}</tbody>
        </table>
      </div>
    );
  };
  

  interface ButtonProps {
    onClick: () => void;
    label: string;
  }
  
  const BlackButton: React.FC<ButtonProps> = ({ onClick, label }) => {
    return (
      <button
        className="bg-black text-white py-2 px-4 rounded"
        onClick={onClick}
      >
        {label}
      </button>
    );
  };
  

export function Cognitive_Hx() {
  const handleHideClick = () => {
    // Implement the logic for hiding non-ADRC here
    console.log('Hide non-ADRC clicked');
  };

  const handleAddRowClick = () => {
    // Implement the logic for adding a new row here
    console.log('Add new row clicked');
  };

  return (
    <div className="p-20 space-y-5">
      <TableComponent />
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <BlackButton onClick={handleHideClick} label="Push to hide non-ADRC" />
          <BlackButton onClick={handleAddRowClick} label="Push to add new row" />
        </div>
      </div>
    </div>
  );
};