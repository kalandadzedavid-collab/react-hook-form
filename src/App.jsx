import { useForm } from "react-hook-form";

const App = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  return (
    <>
      <h2 className="text-amber-200 bg-black text-xl">hello</h2>
      <form
        onSubmit={handleSubmit((data) => {
          console.log(data);
          reset();
        })}
        className="flex flex-col gap-2"
      >
        <div className="p-2">
          <input
            {...register("name", {
              required: "name is required",
              minLength: { value: 2, message: "not a real name" },
              pattern: {value: /^[A-Za-z\s]+$/, message: "only letters are available"}
            })}
            className={`${
              errors.name ? "bg-red-500" : "bg-amber-200"
            } bg-amber-200 px-1.5 outline-0`}
            placeholder="name"
          />
          {errors.name && (
            <p className="text-red-600 uppercase font-semibold">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="p-2">
          <input
            {...register("surname", {
              required: "surname is required",
              minLength: { value: 2, message: "not a real surname" },
              pattern: {value: /^[A-Za-z\s]+$/, message: "only letters are available"}
            })}
            className={`${
              errors.surname ? "bg-red-500" : "bg-amber-200"
            } bg-amber-200 px-1.5 outline-0`}
            placeholder="surname"
          />
          {errors.surname && (
            <p className="text-red-600 uppercase font-semibold">
              {errors.surname.message}
            </p>
          )}
        </div>
        <div className="p-2">
          <input
            className={`bg-green-950 px-2 py-1 rounded text-white outline-0`}
            type="submit"
            placeholder="submit"
          />
        </div>
      </form>
    </>
  );
};

export default App;
