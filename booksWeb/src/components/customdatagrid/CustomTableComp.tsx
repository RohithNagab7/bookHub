import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { CustomTableStateProps } from "./CustomTableUtils";
import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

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


  useEffect(() => {
    let data = originalData ? [...originalData] : [];

    if (selectedOption && selectedOption !== "All") {
      data = data.filter(
        (item) =>
          item.status === selectedOption || item.genre === selectedOption
      );
    }

    if (searchValue) {
      data = data.filter((item) =>
        searchFields.some((field: string) =>
          item[field]
            ?.toString()
            .toLowerCase()
            .includes(searchValue.toLowerCase())
        )
      );
    }

    setState((prev) => ({
      ...prev,
      filteredData: data,
    }));
  }, [searchValue, selectedOption, originalData, searchFields]);

  const handleNavigateRoute = () => {
    navigate("/addbook");
  }

  return (
    <div className="w-[100%] flex flex-col gap-2">
      <div className="flex justify-between items-center w-[100%]">
        <div className="flex flex-wrap justify-start mb-4 gap-2 w-[100%]">
          <input
            type="text"
            placeholder="Search by title and author"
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
          className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 
               text-white font-bold py-2 px-6 rounded-lg
               transform transition duration-200 hover:scale-102 hover:shadow-lg
               animate-gradient-bg w-[15%]"
          onClick={handleNavigateRoute}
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
          getRowId={(row) => row._id}
          pagination
          disableColumnMenu
          loading={isLoading}
          sx={{
            // Header row default background
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "rgba(255, 165, 0, 0.2)", // light orange default
              color: "#000",
              fontWeight: "bold",
              fontSize: "16px",
            },
            // Optional: individual header cell hover (even lighter orange)
            "& .MuiDataGrid-columnHeader": {
              transition: "background-color 0.3s",

              backgroundColor: "rgba(251, 230, 206, 0.725)", // very light orange on hover
            },
            "& .MuiDataGrid-cell": {
              justifyContent: "center", // center-align cell content
              textAlign: "start", // center-align text
            },
          }}
        />
      </div>
    </div>
  );
}

export default CustomTableComp;
