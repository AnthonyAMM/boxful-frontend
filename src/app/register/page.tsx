'use client';

import Link from 'next/link';

import {

    useState

} from 'react';

import locale from 'antd/locale/es_ES';

import dayjs from 'dayjs';

import 'dayjs/locale/es';

import {

    Button,
    DatePicker,
    Form,
    Input,
    Modal,
    Select,
    ConfigProvider,
    message

} from 'antd';

import axios from 'axios';

import {

    useRouter

} from 'next/navigation';

dayjs.locale('es');

export default function RegisterPage() {

    const [

        open,
        setOpen

    ] = useState(false);

    const [

        formData,
        setFormData

    ] = useState<any>(null);

    const router =
        useRouter();

    const onFinish =
        async (values: any) => {

            if (

                values.password !==
                values.confirmPassword

            ) {

                message.error(

                    'Las contraseñas no coinciden'

                );

                return;

            }

            setFormData(values);

            setOpen(true);

        };

    const handleRegister =
        async () => {

            try {

                const {

                    confirmPassword,

                    ...cleanData

                } = formData;

                await axios.post(

                    'http://localhost:3000/auth/register',

                    {

                        ...cleanData,

                        birthDate:

                            formData.birthDate
                                ?.toISOString()

                    }

                );

                message.success(

                    'Usuario registrado correctamente'

                );

                setOpen(false);

                router.push('/login');

            }

            catch (error: any) {

                console.log(error);

                message.error(

                    error?.response?.data?.message ||

                    'Error al registrar'

                );

            }

        };

    return (

        <ConfigProvider locale={locale}>

            <div

                style={{

                    display: 'flex',

                    minHeight: '100vh',

                    background: '#FFFFFF'

                }}

            >

                {/* LEFT */}

                <div

                    style={{

                        width: '50%',

                        display: 'flex',

                        justifyContent: 'center',

                        alignItems: 'center',

                        padding: '50px'

                    }}

                >

                    <div

                        style={{

                            width: '100%',

                            maxWidth: '560px'

                        }}

                    >

                        {/* BACK */}

                        <Link

                            href='/login'

                            style={{

                                textDecoration: 'none',

                                color: '#111827',

                                fontSize: '20px',

                                display: 'inline-block',

                                marginBottom: '25px'

                            }}

                        >

                            ←

                        </Link>

                        {/* TITLES */}

                        <h1

                            style={{

                                fontSize: '38px',

                                fontWeight: 700,

                                marginBottom: '10px',

                                color: '#111827'

                            }}

                        >

                            Cuéntanos de ti

                        </h1>

                        <p

                            style={{

                                color: '#6B7280',

                                marginBottom: '45px',

                                fontSize: '16px'

                            }}

                        >

                            Completa la información de registro

                        </p>

                        {/* FORM */}

                        <Form

                            layout='vertical'

                            onFinish={onFinish}

                        >

                            <div

                                style={{

                                    display: 'flex',

                                    gap: '18px'

                                }}

                            >

                                <Form.Item

                                    label='Nombre'

                                    name='name'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Ingrese su nombre'

                                        }

                                    ]}

                                >

                                    <Input

                                        placeholder='Digita tu nombre'

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                                <Form.Item

                                    label='Apellido'

                                    name='lastName'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Ingrese su apellido'

                                        }

                                    ]}

                                >

                                    <Input

                                        placeholder='Digita tu apellido'

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                            </div>

                            <div

                                style={{

                                    display: 'flex',

                                    gap: '18px'

                                }}

                            >

                                <Form.Item

                                    label='Sexo'

                                    name='gender'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Seleccione sexo'

                                        }

                                    ]}

                                >

                                    <Select

                                        placeholder='Seleccionar'

                                        size='large'

                                        style={{

                                            height: '48px'

                                        }}

                                        options={[

                                            {

                                                label: 'Masculino',

                                                value: 'M'

                                            },

                                            {

                                                label: 'Femenino',

                                                value: 'F'

                                            }

                                        ]}

                                    />

                                </Form.Item>

                                <Form.Item

                                    label='Fecha de nacimiento'

                                    name='birthDate'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Seleccione fecha'

                                        }

                                    ]}

                                >

                                    <DatePicker

                                        format='DD/MM/YYYY'

                                        size='large'

                                        style={{

                                            width: '100%',

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                            </div>

                            <div

                                style={{

                                    display: 'flex',

                                    gap: '18px'

                                }}

                            >

                                <Form.Item

                                    label='Correo electrónico'

                                    name='email'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Ingrese correo'

                                        }

                                    ]}

                                >

                                    <Input

                                        placeholder='Digitar correo'

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                                <Form.Item

                                    label='Número de WhatsApp'

                                    name='whatsapp'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Ingrese WhatsApp'

                                        }

                                    ]}

                                >

                                    <Input

                                        placeholder='77777777'

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                            </div>

                            <div

                                style={{

                                    display: 'flex',

                                    gap: '18px'

                                }}

                            >

                                <Form.Item

                                    label='Contraseña'

                                    name='password'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Ingrese contraseña'

                                        }

                                    ]}

                                >

                                    <Input.Password

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                                <Form.Item

                                    label='Repetir contraseña'

                                    name='confirmPassword'

                                    style={{ flex: 1 }}

                                    rules={[

                                        {

                                            required: true,

                                            message:
                                                'Repita contraseña'

                                        }

                                    ]}

                                >

                                    <Input.Password

                                        size='large'

                                        style={{

                                            height: '48px',

                                            borderRadius: '10px'

                                        }}

                                    />

                                </Form.Item>

                            </div>

                            <Button

                                type='primary'

                                htmlType='submit'

                                block

                                style={{

                                    marginTop: '15px',

                                    height: '52px',

                                    borderRadius: '12px',

                                    fontSize: '16px',

                                    fontWeight: 600,

                                    background: '#3554D1'

                                }}

                            >

                                Siguiente

                            </Button>

                        </Form>

                    </div>

                </div>

                {/* RIGHT */}

                <div

                    style={{

                        width: '50%',

                        background:
                            '#F3F3F3'

                    }}

                />


                {/* MODAL */}

                <Modal

                    open={open}

                    footer={null}

                    onCancel={() => setOpen(false)}

                    centered

                    width={420}

                >

                    <div

                        style={{

                            padding: '10px 5px',

                            textAlign: 'center'

                        }}

                    >

                        <h2

                            style={{

                                fontSize: '28px',

                                fontWeight: 700,

                                marginBottom: '12px',

                                color: '#111827'

                            }}

                        >

                            Confirmar número

                        </h2>

                        <p

                            style={{

                                color: '#6B7280',

                                fontSize: '15px',

                                lineHeight: 1.6,

                                marginBottom: '35px'

                            }}

                        >

                            ¿Desea continuar con el número

                            <strong>

                                {' '}
                                +503 {formData?.whatsapp}

                            </strong>

                            ?

                        </p>

                        <div

                            style={{

                                display: 'flex',

                                gap: '12px'

                            }}

                        >

                            <Button

                                block

                                size='large'

                                onClick={() => setOpen(false)}

                                style={{

                                    height: '48px',

                                    borderRadius: '10px'

                                }}

                            >

                                Cancelar

                            </Button>

                            <Button

                                type='primary'

                                block

                                size='large'

                                onClick={handleRegister}

                                style={{

                                    height: '48px',

                                    borderRadius: '10px',

                                    background: '#3554D1'

                                }}

                            >

                                Confirmar

                            </Button>

                        </div>

                    </div>

                </Modal>

            </div>

        </ConfigProvider>

    );

}