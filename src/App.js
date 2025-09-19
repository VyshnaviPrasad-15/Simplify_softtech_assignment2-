import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import UserList from "./components/UserList";
import Spinner from "./components/Spinner";
import UserFormModal from "./components/UserFormModal";
import "antd/dist/reset.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAddUser = (newUser) => {
    setUsers([...users, newUser]);
    setIsModalVisible(false);
  };

  const handleEditUser = (updatedUser) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
    setEditingUser(null);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="app">
      <Header onAddUser={() => setIsModalVisible(true)} />
      {loading ? (
        <Spinner />
      ) : (
        <UserList
          users={users}
          onDeleteUser={handleDeleteUser}
          onEditUser={setEditingUser}
        />
      )}
      <UserFormModal
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onAddUser={handleAddUser}
      />
      {editingUser && (
        <UserFormModal
          visible={!!editingUser}
          onCancel={() => setEditingUser(null)}
          onAddUser={handleEditUser}
          user={editingUser}
        />
      )}
    </div>
  );
}

export default App;
