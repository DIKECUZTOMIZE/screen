import React from "react";
import SearchInput from "../../../search/ui/components/SearchInput";

const Navbar = () => {
  return (
    <div className="w-full bg-black  text-white px-10 py-5  flex justify-between text-2xl">
      <h1>Logo</h1>
      <div className="flex gap-10">
        <h1>Home</h1>
        <SearchInput   placeholder="search for a song" type={"text"} />
      </div>
      <button>Login</button>
    </div>
  );
};

export default Navbar;
