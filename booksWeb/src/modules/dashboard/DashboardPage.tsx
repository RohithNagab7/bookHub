import { useQuery } from "@tanstack/react-query";
import CustomTableComp from "../../components/customdatagrid/CustomTableComp";
import { getBooks } from "./DashBoardServices";
import type { GridColDef } from "@mui/x-data-grid";

function DashBoardPage() {
  // const queryClient = useQueryClient();

    const { data: books, isLoading } = useQuery({
      queryKey: ["books"],
      queryFn: getBooks,
    });
  
  console.log(books);
  
    const columns: GridColDef[] = [
      { field: "id", headerName: "ID", width: 90 },
      { field: "title", headerName: "Title", flex: 1 },
      { field: "author", headerName: "Author", flex: 1 },
      { field: "genre", headerName: "Genre", flex: 1 },
      { field: "status", headerName: "Status", flex: 1 },
    ];

    // Searchable fields
    const searchFields: (keyof (typeof books)[0])[] = ["title", "author"];

    // Filter options
    const filterOptions = ["Available", "Issued", "Horror", "Comedy"];
    return (
      <div className=" flex flex-col justify-center items-center w-screen h-screen overflow-y-auto p-12 bg-[#f9fafb] ">
        <CustomTableComp
          rows={books}
          columns={columns}
          options={filterOptions}
          isLoading={isLoading}
          searchFields={searchFields}
        />
      </div>
    );
}

export default DashBoardPage;