import React, { useState } from "react";
import { Card, Tooltip } from "antd";
import {
  HeartOutlined,
  DeleteFilled,
  EditOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  HeartFilled,
} from "@ant-design/icons";
import "./index.css";

const UserCard = ({ user, onDelete, onEdit }) => {
  const [liked, setLiked] = useState(false);

  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      className="user-card"
      cover={<img alt={user.username} src={avatarUrl} />}
      actions={[
        <Tooltip title="Like" key="like">
          {liked ? (
            <HeartFilled
              style={{ color: "#ff4d4f", fontSize: 20 }}
              onClick={() => setLiked(!liked)}
            />
          ) : (
            <HeartOutlined
              style={{ color: "#ff4d4f", fontSize: 20 }}
              onClick={() => setLiked(!liked)}
            />
          )}
        </Tooltip>,
        <Tooltip title="Edit" key="edit">
          <EditOutlined
            style={{ color: "#bfbfbf", fontSize: 20, cursor: "pointer" }}
            onClick={onEdit}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1677ff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#bfbfbf")}
          />
        </Tooltip>,
        <Tooltip title="Delete" key="delete">
          <DeleteFilled
            style={{ color: "#bfbfbf", fontSize: 20, cursor: "pointer" }}
            onClick={onDelete}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1677ff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#bfbfbf")}
          />
        </Tooltip>,
      ]}
    >
      <Card.Meta
        title={user.name}
        description={
          <div>
            <p>
              <MailOutlined style={{ marginRight: 8 }} />
              {user.email}
            </p>
            <p>
              <PhoneOutlined style={{ marginRight: 8 }} />
              {user.phone}
            </p>
            <p>
              <GlobalOutlined style={{ marginRight: 8 }} />
              {user.website}
            </p>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;
