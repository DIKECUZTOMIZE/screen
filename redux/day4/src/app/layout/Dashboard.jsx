import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../feature/dashboard/ui/components/Navbar";
import { Group, Panel } from "react-resizable-panels";

const Dashboard = () => {
  return (
    <div className="h-screen">
      <Navbar />

      <div className="bg-black h-[80%] w-full  p-5 ">
        <Group className="gap-2">
          <Panel maxSize={'20%'} minSize={'15%'} className=" p-5 bg-[#121212]  ">left side</Panel>
          <Panel className="bg-[#121212]"><Outlet/></Panel>
          <Panel maxSize={'20%'} minSize={'15%'}     className="bg-[#121212] p-5">left side</Panel>
        </Group>
      </div>
    </div>
  );
};

export default Dashboard;
