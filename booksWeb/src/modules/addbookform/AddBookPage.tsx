import { useForm, Controller } from "react-hook-form";
import { BookFormFields } from "./AddBookFormFields";
import SelectFieldComp from "../../components/selectfield/SelectFieldComp";
import InputFieldComp from "../../components/inputfield/InputFieldsComp";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookFormSchema, type BookFormValues } from "./AddBookUtils";

function AddBookPage() {
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookFormSchema),
  });
  return (
    <div className=" flex flex-col justify-center items-center w-screen h-screen overflow-y-auto p-12 bg-[#f9fafb] ">
      <form className="border-[#fe6c02] gap-12 p-6" onClick={handleSubmit()}>
        <div className="grid grid-cols-2">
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
                    error={errors[field.name as keyof BookFormValues]?.message}
                  />
                )
              }
            />
          ))}
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
}

export default AddBookPage;
