import { FaGoogle, FaApple, FaWallet, FaBitcoin } from "react-icons/fa";
import PasswordInput from "../Common/PasswordInput";
import CustomSiteBtn from "../Common/CustomSiteBtn";
import CustomInput from "../Common/CustomInput";
import Suggestion from "../Common/Suggestion";
import SubmitBtn from "../Common/SubmitBtn";
import Divider from "../Common/Divider";

const LoginScreen = ({
  values,
  errors,
  touched,
  handleChange,
  handleSubmit,
  loading,
}) => {
  return (
    <div className="h-screen  px-5 z-full bg-white flex items-center justify-center">
      <div className="w-65 sm:w-75 md:w-100 lg:w-125 bg-[#f8f8f8] rounded-[18px] border-gray-300 h-156 border">
        <form
          onSubmit={handleSubmit}
          className=" bg-white p-8 rounded-[18px] border border-gray-300 h-143"
        >
          {/* {errors.email && touched.email && (
            <div className="text-red-700">{errors.email}</div>
            )} */}
          <CustomInput
            inputClassName={
              "border-[1.5px] border-gray-300 rounded-[10px] p-3 h-10"
            }
            labelClassName={"text-sm text-gray-600 font-semibold"}
            placeholder="Enter your email address"
            handleChange={handleChange}
            label="Email address"
            value={values.email}
            touched={touched}
            errors={errors}
            name={"email"}
          />

          <PasswordInput
            handleChange={handleChange}
            value={values.password}
            status={"visible"}
            touched={touched}
            name={"password"}
            type={"password"}
            errors={errors}
          />

          <SubmitBtn
            btnClassName={` h-10 w-full rounded-lg flex items-center justify-center bg-linear-to-r hover:cursor-pointer ${loading ? "bg-blue-900" : "bg-black"}  text-white p-2 mb-2 mt-4`}
            btnText={`${loading ? "loading..." : "Log In"}`}
            handleClick={handleSubmit}
            isDisable={loading}
          />

          <Divider />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Google"}
            Icon={<FaGoogle />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Apple"}
            Icon={<FaApple />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Binance"}
            Icon={<FaBitcoin />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Wallet"}
            Icon={<FaWallet />}
          />
        </form>
        <Suggestion
          suggestion={"Don't have an account yet?"}
          page={"Sign up"}
          url={"signup"}
        />
      </div>
    </div>
  );
};

export default LoginScreen;
