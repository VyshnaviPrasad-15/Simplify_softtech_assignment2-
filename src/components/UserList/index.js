import React from "react";
import { Row, Col } from "antd";
import UserCard from "../UserCard";
import "./index.css";

const UserList = ({ users, onDeleteUser, onEditUser }) => (
  <div className="user-list">
    <Row gutter={[16, 16]}>
      {users.map((user) => (
        <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
          <UserCard
            user={user}
            onDelete={() => onDeleteUser(user.id)}
            onEdit={() => onEditUser(user)}
          />
        </Col>
      ))}
    </Row>
  </div>
);

export default UserList;
