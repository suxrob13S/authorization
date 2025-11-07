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

        <div className=' Register-page p-20' style={{ width: "100%", height: "100vh" }} >

            <Form style={{ opacity: "0.8", maxWidth: 650, height: "60%", display: "flex", gap: "50px", alignItems: "center" }} className='p-10  bg-gray-900 ml-auto mr-auto mt-20  rounded-xl '
                name="basic"
                labelCol={{ span: 8 }}
                wrRegistererCol={{ span: 16 }}
                initialValues={{ remember: true }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
            >
                <h1 style={{ position: "absolute", color: "white", top: '180px', fontSize: "30px", right: "47%" }} >Login form</h1>
                <div style={{ width: "50%" }} >
                    <Form.Item

                        name="username"
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >username</p>
                        <Input className='r-input p-2 ' placeholder='Please input your username!' />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >Email address</p>
                        <Input className='r-input p-2' placeholder='Please input your email!' />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >Password</p>
                        <Input type='password' className='r-input p-2' placeholder='Please input your password!' />
                    </Form.Item>
                </div>

                <div style={{ width: "50%" }}>
                    <Form.Item
                        name="firstName"
                        rules={[{ required: true, message: 'Please input your firstName!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >FirstName</p>
                        <Input className='r-input p-2' placeholder='Please input your firstName!' />
                    </Form.Item>
                    <Form.Item
                        name="lastName"
                        rules={[{ required: true, message: 'Please input your lastName!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >Last Name</p>
                        <Input className='r-input p-2' placeholder='Please input your lastName!' />
                    </Form.Item>
                    <Form.Item
                        name="phone"
                        rules={[{ required: true, message: 'Please input your phone!' }]}
                    >
                        <p style={{ color: "white", fontSize: "16px", marginBottom: "5px" }} >Phone  number</p>
                        <Input className='r-input p-2' placeholder='Please input your phone!' />
                    </Form.Item>




                </div>
                <Form.Item style={{ position: 'absolute', top: "60%", right: "49%" }} label={null}>
                    <Button style={{ padding: "20px 50px", fontSize: "18px" }} type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>

            {
                message ?
                    <Alert style={{ position: "absolute", right: "20px", top: "20px" }} message={message} type="success" showIcon />
                    : <></>
            }
        </div>
    </>
    )
};
export default Register;