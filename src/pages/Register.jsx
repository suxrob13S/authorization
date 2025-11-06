import { Alert, Button, Form, Input, message } from 'antd';
import { signup } from '../services/authServices';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';



function Register() {
    const navigate = useNavigate();
    const [message, setMessage] = useState('');


    async function onFinish(data) {
        const response = await signup(data);

        if (response.success) {
            setMessage(response.message)
            localStorage.setItem("token", response.data.accessToken);
            navigate("/profile")
        } else {
            setMessage(response.message)
        }

    }


    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };
    return (<>

        <Form
            name="basic"
            labelCol={{ span: 8 }}
            wrRegistererCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please input your username!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, message: 'Please input your email!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please input your password!' }]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item
                label="Familiya"
                name="firstName"
                rules={[{ required: true, message: 'Please input your email!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="lastName"
                name="lastName"
                rules={[{ required: true, message: 'Please input your email!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="phone"
                name="phone"
                rules={[{ required: true, message: 'Please input your email!' }]}
            >
                <Input />
            </Form.Item>



            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>

        {
            message ?
                <Alert style={{ position: "absolute", right: "20px", top: "20px" }} message={message} type="success" showIcon />
                : <></>
        }
    </>
    )
};
export default Register;