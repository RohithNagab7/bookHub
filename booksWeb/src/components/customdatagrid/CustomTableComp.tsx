import  { useState, useEffect } from "react";
import { DataGrid} from "@mui/x-data-grid";
import type { CustomTableStateProps } from "./CustomTableUtils";

const InitialState: CustomTableStateProps = {
    originalData: [],
    filteredData: [],
    searchValue: "",
    selectedOption: "", // e.g., { status: 'Available', genre: 'Fantasy' }
  };

function CustomTableComp(props: any) {
  const { rows, columns, options, searchFields, isLoading } = props;

  const [state, setState] = useState<CustomTableStateProps>(InitialState);
  const { searchValue, selectedOption, originalData, filteredData } = state;

  // Initialize original data
  useEffect(() => {
    if (rows) {
      // I have maintained two copies of the data after getting it from prop(row)
      //  originalData the full, unmodified dataset that stays intact.
      //  filteredData the working dataset used for search and filter operations.
      //  so, any search or filter updates only affect filteredData, keeping the original data safe
  
      setState((prev) => ({
        ...prev,
        originalData: rows,
        filteredData: rows,
      }));
    }
  }, [rows]);
  // const handleSearch = () => {
  //   if (!state.searchValue) {
  //     // Reset filteredData to originalData if search is empty
  //     setState((prev) => ({
  //       ...prev,
  //       filteredData: [...prev.originalData],
  //     }));
  //     return;
  //   }

  //   const filtered = state.filteredData.filter((item) =>
  //     searchFields.some((field) =>
  //       item[field]
  //         ?.toString()
  //         .toLowerCase()
  //         .includes(state.searchValue.toLowerCase())
  //     )
  //   );

  //   setState((prev) => ({
  //     ...prev,
  //     filteredData: filtered,
  //   }));
  // };

  // // Handle Filter
  // const handleFilter = () => {
  //   if (selectedOption === "All") {
  //     setState((prev) => ({
  //       ...prev,
  //       filteredData: [...prev.originalData],
  //     }));
  //     return;
  //   }

  //   const filtered = filteredData.filter(
  //     (item) =>
  //       item.status === selectedOption ||
  //       item.genre === selectedOption
  //   );

  //   setState((prev) => ({
  //     ...prev,
  //     filteredData: filtered,
  //   }));
  // };

  // // Apply Search dynamically
  // useEffect(() => {
  //   handleSearch();
  // }, [state.searchValue]);

  // // Apply Filter dynamically
  // useEffect(() => {
  //   handleFilter();
  // }, [state.selectedOption]);

  // Search handler
  const handleSearch = () => {
    if (!searchValue) {
      setState((prev) => ({
        ...prev,
        filteredData: [...prev.originalData],
      }));
      return;
    }

    const filtered = originalData.filter((item) =>
      searchFields.some((field: string) =>
        item[field]
          ?.toString()
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      )
    );

    setState((prev) => ({
      ...prev,
      filteredData: filtered,
    }));
  };

  // Filter handler
  const handleFilter = () => {
    if (selectedOption === "All") {
      setState((prev) => ({
        ...prev,
        filteredData: [...prev.originalData],
      }));
      return;
    }

    const filtered = originalData.filter(
      (item) => item.status === selectedOption || item.genre === selectedOption
    );

    setState((prev) => ({
      ...prev,
      filteredData: filtered,
    }));
  };

  useEffect(() => {
    handleSearch();
  }, [searchValue, originalData]);

  useEffect(() => {
    handleFilter();
  }, [selectedOption, originalData]);

  return (
    <div className="w-[100%]">
      <div className="flex justify-between items-center w-[100%]">
        <div className="flex flex-wrap justify-start mb-4 gap-2 w-[100%]">
          <input
            type="text"
            placeholder="Search"
            value={searchValue}
            onChange={(e) =>
              setState((prev) => ({ ...prev, searchValue: e.target.value }))
            }
            className="border border-gray-400 rounded px-2 py-1 outline-none 
             hover:border-[#fe6c02] focus:border-[#fe6c02] w-[20%]"
          />

          <select
            value={state.selectedOption}
            onChange={(e) =>
              setState((prev) => ({ ...prev, selectedOption: e.target.value }))
            }
            className="border border-gray-400 rounded px-2 py-1 outline-none 
             hover:border-[#fe6c02] focus:border-[#fe6c02] w-[10%]"
          >
            <option value="All">All</option>
            {options.map((opt: string) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <button
          className="bg-blue-500 text-white px-4 py-1 rounded w-[20%]"
          // onClick={}
        >
          Add Book
        </button>
      </div>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          columns={columns}
          rows={filteredData}
          paginationModel={{ pageSize: 10, page: 0 }}
          pageSizeOptions={[10]}
          pagination
          disableColumnMenu
          loading={isLoading}
          slots={{
            noRowsOverlay: () => (
              <div className="flex items-center justify-center h-full text-gray-500 font-medium">
                No Books Found
              </div>
            ),
          }}
        />
      </div>
    </div>
  );
}

export default CustomTableComp;
