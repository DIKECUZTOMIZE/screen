 
import Input from "../../../shared/components/Input";
import useRHF from "../../../shared/hooks/useRHF";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  let { register, handleSubmit, errors, reset } = useRHF();
  let { handleRegisterAdminsForm,navigate } = useAuth();



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm">Login to your account</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleRegisterAdminsForm)}
          className="space-y-4"
        >
             <Input
            register={register}
            rules={{ required: "required is name" }}
            name={"name"}
            label={"Name"}
            type="text"
            placeholder={"Enter your name"}
            error={errors.name}
            reset={reset}
          />
          <Input
            register={register}
            rules={{ required: "required is email" }}
            name={"email"}
            label={"Email"}
            type="email"
            placeholder={"Enter your email"}
            error={errors.email}
            reset={reset}
          />
          <Input
            register={register}
            rules={{ required: "required is password" }}
            name={"password"}
            label={"Password"}
            type="password"
            placeholder={"Enter your password"}
            error={errors.password}
            reset={reset}
          />

          <button className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition">
            Register
          </button>
        </form>
       
        {/* Divider */}
        <div className="my-6 flex items-center gap-2">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social */}
        <div className="flex gap-3">
          <button className="flex-1 border py-2 rounded-lg hover:bg-gray-50">
            Google
          </button>
          <button className="flex-1 border py-2 rounded-lg hover:bg-gray-50">
            Facebook
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span onClick={()=>navigate('/')}  className="text-indigo-500 hover:underline">
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
