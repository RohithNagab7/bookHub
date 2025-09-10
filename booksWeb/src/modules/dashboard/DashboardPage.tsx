import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import CustomTableComp from "../../components/customdatagrid/CustomTableComp";
import { deleteBook, getBooks } from "./DashBoardServices";
import type { GridColDef } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import type { GridRenderCellParams } from "@mui/x-data-grid";

function DashBoardPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

    const { data: books, isLoading } = useQuery({
      queryKey: ["books"],
      queryFn: getBooks,
      refetchOnMount: "always",
      refetchOnWindowFocus: true, 
      staleTime: 0,
    });
  
      const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteBook(id),
        onSuccess: (deletedId: string) => {
          queryClient.setQueryData<any[]>(["books"], (oldBooks) =>
            oldBooks?.filter((b) => b.id !== deletedId)
          );
        },
      });

      const columns: GridColDef[] = [
        { field: "title", headerName: "Title", flex: 1 },
        { field: "author", headerName: "Author", flex: 1 },
        { field: "genre", headerName: "Genre", flex: 1 },
        { field: "status", headerName: "Status", flex: 1 },
        {
          field: "edit",
          headerName: "Edit",
          flex: 0.5,
          sortable: false,
          filterable: false,
          renderCell: (params: GridRenderCellParams) => (
            <button
              className="bg-yellow-400 text-white px-2 py-0 rounded h-10 text-center"
              onClick={() => navigate(`/addbook/${params.row._id}`)}
            >
              Edit
            </button>
          ),
        },
        {
          field: "delete",
          headerName: "Delete",
          flex: 0.5,
          sortable: false,
          filterable: false,
          renderCell: (params: GridRenderCellParams) => (
            <button
              className="bg-red-500 text-white px-2 py-1 h-10 rounded"
              onClick={() => deleteMutation.mutate(params.row._id)}
            >
              Delete
            </button>
          ),
        },
      ];

    // Searchable fields
    const searchFields: (keyof (typeof books)[0])[] = ["title", "author"];

    // Filter options
    const filterOptions = ["available", "issued", "horror", "comedy", "fantasy"];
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