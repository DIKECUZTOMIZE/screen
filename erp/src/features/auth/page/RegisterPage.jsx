import { Btn } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import useAuth from "../hooks/useAuth";

const RegisterPage = () => {
  let { navigate, register, handleSubmit, errors, handelRegisterFormSubmit } =
    useAuth();
  return (
    <div className="min-h-screen  bg-linear-to-br from-slate-50 via-blue-50/50 to-indigo-50 flex items-center justify-center p-4 font-sans">
      <div className=" w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/50 p-8 pb-12 relative overflow-hidden">
        {/* Decorative top-right glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-400/20 to-indigo-500/20 rounded-bl-full blur-xl -mr-20 -mt-20" />

        {/* Main Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent mb-3">
            Employee Central
          </h1>
          <div className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
            Welcome Back
          </div>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
            Enter your credentials to access the admin workspace.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handelRegisterFormSubmit)}>
          <div className="space-y-6">
            {/* Name Field */}
            <Input
              register={register}
              name={"name"}
              rules={{
                required: "name is required pleas",
              }}
              label={"CORPORATE NAME"}
              type={"text"}
              placeholder={"name"}
              error={errors.name}
            />
            {/* Email Field */}
            <Input
              register={register}
              name={"email"}
              rules={{
                required: "email is required pleas",
              }}
              label={"CORPORATE EMAIL"}
              type={"email"}
              placeholder={"alex.rivers@company.com"}
              error={errors.email}
            />

            {/* Password Field */}
            <Input
              register={register}
              name={"password"}
              rules={{
                required: "password is required pleas",
                minLength: {
                  value: 6,
                  message: "pleas six digit minlength ",
                },
              }}
              label={"CORPORATE PASSWORD"}
              type={"password"}
              placeholder={"password"}
              error={errors.password}
            />
            {/* Login Button */}
            <Btn text={"Register"} />
          </div>
        </form>

        <p className="text-center">
          Don't have an account?
          <span
            onClick={() => navigate("/")}
            className="text-blue-500 text-center"
          >
            Login{" "}
          </span>
        </p>

        {/* Technical Assistance */}
        <div className=" pt-2 text-center    ">
          <p className="text-xs text-gray-500 mb-1">
            Need technical assistance?
            <span className="text-xs font-semibold text-blue-700">
              {" "}
              Contact System <br /> Administrator
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
