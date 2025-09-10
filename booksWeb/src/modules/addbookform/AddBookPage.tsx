import { useForm, Controller } from "react-hook-form";
import { BookFormFields } from "./AddBookFormFields";
import SelectFieldComp from "../../components/selectfield/SelectFieldComp";
import InputFieldComp from "../../components/inputfield/InputFieldsComp";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookFormSchema, type BookFormValues } from "./AddBookUtils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBook, updateBook } from "../dashboard/DashBoardServices";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function AddBookPage() {
  const queryClient = useQueryClient();
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

  const books = queryClient.getQueryData<any[]>(["books"]);
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookFormSchema),
  });

  useEffect(() => {
    if (id && books) {
      const bookToEdit = books.find((b) => b._id === id);
      if (bookToEdit) {
        setValue("title", bookToEdit.title);
          setValue("author", bookToEdit.author);
          setValue("genre", bookToEdit.genre);
          setValue("year", String(bookToEdit.year));
          setValue("status", bookToEdit.status);
        // set other fields as needed
      }
    }
  }, [id, books, setValue]);

  const mutation = useMutation({
    mutationFn: (book: BookFormValues) => addBook(book),
    onSuccess: () => {
      // Invalidate / refetch books after adding
        queryClient.invalidateQueries({ queryKey: ["books"] });

        navigate("/dashboard");
    },
  });
    
      const updateMutation = useMutation({
        mutationFn: (book: BookFormValues) => updateBook(id!, book),
          onSuccess: () => {
             queryClient.invalidateQueries({ queryKey: ["books"] });
 
              navigate("/dashboard");
          }
        
      });

 
    const onSubmit = () => {
        const values = getValues();
     if (id) {
       updateMutation.mutate(values);
     } else {
       mutation.mutate(values);
     }
  };
  return (
    <div className=" flex flex-col justify-center items-center w-screen h-screen overflow-y-auto p-12 bg-[#f9fafb] ">
      <form
        className="border-[#fe6c02] border-1 flex flex-col justify-center items-center rounded-3xl gap-12 p-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-2 gap-12">
          {BookFormFields.map((field) => (
            <Controller
              name={field.name as keyof BookFormValues}
              key={field.name}
              control={control}
              render={({ field: inputField }) =>
                field.type === "select" ? (
                  <SelectFieldComp
                    heading={field.heading}
                    item={field.item}
                    error={errors[field.name as keyof BookFormValues]?.message}
                    {...inputField}
                  />
                ) : (
                  <InputFieldComp
                    heading={field.heading}
                    {...inputField}
                    type={field.type}
                    error={errors[field.name as keyof BookFormValues]?.message}
                  />
                )
              }
            />
          ))}
        </div>
        <button
          type="submit"
          className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 
               text-white font-bold py-3 px-12 rounded-lg
               transform transition duration-200 hover:scale-102 hover:shadow-lg
               animate-gradient-bg"
        >
          {id ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}

export default AddBookPage;
