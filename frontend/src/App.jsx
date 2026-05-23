import React from "react";

import Login from "./components/Login";

import Success from "./components/Success";

import {
  Routes,
  Route
} from "react-router-dom";

const App = () => {

  return (

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/success"
        element={<Success />}
      />

    </Routes>

  );
};

export default App;