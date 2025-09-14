import React from "react";
import { CircularProgress } from "@mui/material";

const Spinner = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height:'80vh'
      }}
    >
      <CircularProgress />
    </div>
  );
};

export default Spinner;
