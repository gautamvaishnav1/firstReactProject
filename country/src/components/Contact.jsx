import React from "react";

const Contact = () => {
  const handleOnSubmit = (e) => {
    const formInputData = e.entries();
    // console.log(formInputData.target.value);
  };
  return (
    <div className="h-full w-full">
      <h1 className="flex justify-center text-3xl font-medium m-3 mb-0 p-4">
        Contact Us
      </h1>
      <form
        action={handleOnSubmit}
        className="flex flex-col  p-3  h-[455px]  items-center"
      >
        <input
          type="text"
          placeholder="Enter Your Name "
          className="w-[300px] border-[0.5px] m-2 mt-0 rounded-2xl p-3"
        />
        <input
          type="email"
          placeholder="Enter your Email here"
          className="w-[300px] border-[0.5px] m-2 rounded-2xl p-3"
        />
        <textarea
          placeholder="Enter Your Comment about us"
          className="w-[300px] border-[0.5px] h-24 m-2 rounded-2xl p-3"
        ></textarea>
        <button
          type="submit"
          className="border w-[250px] cursor-pointer hover:bg-green-600 py-4 px-3 rounded-2xl"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
