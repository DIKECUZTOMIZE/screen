import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../feature/dashboard/page/components/Navbar";
import { Group, Panel } from "react-resizable-panels";
import Player from "../../feature/player/ui/page/Player";

const DashboardLayout = () => {
  return (
    <div className="h-screen">
      <Navbar />
      <div className=" h-[80%] bg-blue-100 ">
        <Group>
          <Panel minSize={"15%"} maxSize={"20%"} className=" bg-[#121212]">
            Left Side
          </Panel>
          <Panel className="bg-green-400">
            <Outlet />
          </Panel>
          <Panel minSize={"15%"} maxSize={"20%"} className="bg-blue-500">
            Right Side
          </Panel>
        </Group>
      </div>
      <Player/>
    </div>
  );
};

export default DashboardLayout;
