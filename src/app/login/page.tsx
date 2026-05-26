'use client';

import Link from 'next/link';
import { Button, Form, Input } from 'antd';
import { jwtDecode } from 'jwt-decode';

import {
    message
} from 'antd';

import {
    useRouter
} from 'next/navigation';

import {
    loginUser
} from '@/services/auth.service';

export default function LoginPage() {

    const router =
        useRouter();

    const onFinish =
        async (values: any) => {

            try {

                const response =
                    await loginUser(

                        values.email,

                        values.password

                    );

                console.log(response);

                // GUARDAR TOKEN

                localStorage.setItem(

                    'token',

                    response.token

                );

                // DECODIFICAR JWT

                const decoded: any =
                    jwtDecode(
                        response.token
                    );

                // GUARDAR NOMBRE USUARIO

                localStorage.setItem(

                    'userName',

                    decoded.name ||
                    decoded.email

                );

                message.success(
                    'Login exitoso'
                );

                router.push(
                    '/create-order'
                );

            } catch (error) {

                message.error(
                    'Credenciales incorrectas'
                );

            }

        };

    return (

        <div

            style={{

                display: 'flex',

                height: '100vh'

            }}

        >

            {/* LEFT SIDE */}

            <div

                style={{

                    width: '50%',

                    background: '#f8f8f8',

                    display: 'flex',

                    justifyContent: 'center',

                    alignItems: 'center'

                }}

            >

                <div

                    style={{

                        width: '70%',

                        maxWidth: '500px'

                    }}

                >

                    <h1

                        style={{

                            fontSize: '36px',

                            marginBottom: '10px',

                            color: '#111827'

                        }}

                    >

                        Bienvenido

                    </h1>

                    <p

                        style={{

                            color: '#6B7280',

                            marginBottom: '50px'

                        }}

                    >

                        Por favor ingresa tus credenciales

                    </p>

                    <Form

                        layout='vertical'

                        onFinish={onFinish}

                    >

                        <Form.Item

                            label='Correo electrónico'

                            name='email'

                        >

                            <Input

                                size='large'

                                placeholder='Digita tu correo'

                            />

                        </Form.Item>

                        <Form.Item

                            label='Contraseña'

                            name='password'

                        >

                            <Input.Password

                                size='large'

                                placeholder='Digita el NIT del comercio'

                            />

                        </Form.Item>

                        <Button

                            type='primary'

                            htmlType='submit'

                            size='large'

                            block

                            style={{

                                marginTop: '30px',

                                height: '50px',

                                borderRadius: '8px',

                                background: '#3554D1'

                            }}

                        >

                            Iniciar sesión

                        </Button>

                    </Form>

                    <p

                        style={{

                            textAlign: 'center',

                            marginTop: '30px',

                            color: '#6B7280'

                        }}

                    >

                        ¿Necesitas una cuenta?{' '}

                        <Link

                            href='/register'

                            style={{

                                fontWeight: 'bold',

                                color: '#111827',

                                cursor: 'pointer',

                                textDecoration: 'none'

                            }}

                        >

                            Regístrate aquí

                        </Link>

                    </p>

                </div>

            </div>

            {/* RIGHT SIDE */}

            <div

                style={{

                    width: '50%',

                    background: '#e5e5e5'

                }}

            />

        </div>

    );

}