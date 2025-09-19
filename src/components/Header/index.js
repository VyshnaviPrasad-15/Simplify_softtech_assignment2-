import React from "react";
import { Button } from "antd";
import "./index.css";

const Header = ({ onAddUser }) => (
  <header className="header">
    <h1>User Profiles</h1>
    <Button type="primary" onClick={onAddUser}>
      Add User
    </Button>
  </header>
);

export default Header;
