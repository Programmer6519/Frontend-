import { FaBitcoin, FaWallet, FaGoogle, FaApple } from "react-icons/fa";
import CustomSiteBtn from "../Common/CustomSiteBtn";
import PasswordInput from "../Common/PasswordInput";
import CustomInput from "../Common/CustomInput";
import Suggestion from "../Common/Suggestion";
import SubmitBtn from "../Common/SubmitBtn";
import Divider from "../Common/Divider";

const SignUpScreen = ({
  handleChange,
  handleSubmit,
  loading,
  touched,
  values,
  errors,
}) => {
  return (
    <div className="h-screen w-full bg-white flex flex-col items-center justify-center">
      <div className="bg-[#f8f8f8] rounded-[18px] border-gray-300 border">
        <div className=" bg-white lg:w-125 p-8 rounded-[18px] border border-gray-300">
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Binance"}
            Icon={<FaBitcoin />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Google"}
            Icon={<FaGoogle />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Wallet"}
            Icon={<FaWallet />}
          />
          <CustomSiteBtn
            btnClassName={"ml-2 font-medium hover:cursor-pointer"}
            btnText={"Continue with Apple"}
            Icon={<FaApple />}
          />
          <Divider />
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
            name="email"
            type="email"
          />

          <PasswordInput
            handleChange={handleChange}
            value={values.password}
            status={"visible"}
            type={"password"}
            name={"password"}
            touched={touched}
            errors={errors}
          />

          <SubmitBtn
            btnClassName={`h-10 w-full rounded-lg flex items-center justify-center bg-linear-to-r hover:cursor-pointer ${loading ? "bg-blue-900" : "bg-black"} text-white p-2 mb-2 mt-4`}
            btnText={`${loading ? "loading..." : "Sign Up"}`}
            handleClick={handleSubmit}
            isDisable={loading}
          />

          <div className="flex">
            <div className="ml-0.5 font-medium text-black">
              <input type="checkbox" />{" "}
            </div>
            <div className="ml-1">
              <div>
                <label className="font-light text-black">
                  please keep me updated by email with the latest news,
                </label>
              </div>
              <label className="font-light text-black">
                research findings, reward programs, event updates.
              </label>
            </div>
          </div>
        </div>
        <Suggestion
          suggestion={"Already have an account?"}
          page={"Login"}
          url={"login"}
        />
      </div>
    </div>
  );
};

export default SignUpScreen;
