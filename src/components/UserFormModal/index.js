import React from "react";
import { Modal, Form, Input, Button } from "antd";
import "./index.css";

const UserFormModal = ({ visible, onCancel, onAddUser, user }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (user) {
      form.setFieldsValue(user);
    } else {
      form.resetFields();
    }
  }, [user, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        const newUser = {
          ...(user || {}),
          id: user ? user.id : Date.now(),
          username: values.username,
          name: values.name,
          email: values.email,
          phone: values.phone,
          website: values.website,
          address: { street: "", suite: "", city: "", zipcode: "" },
          company: { name: "" },
        };
        onAddUser(newUser);
        form.resetFields();
      })
      .catch((info) => console.log("Validate Failed:", info));
  };

  return (
    <Modal
      open={visible}
      title={user ? "Edit User" : "Add New User"}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          {user ? "OK" : "Add User"}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: "email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Phone"
          rules={[{ required: true, type: "string" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="website"
          label="Website"
          rules={[{ required: true, type: "string" }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserFormModal;
