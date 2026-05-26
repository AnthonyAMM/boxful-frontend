'use client';

import {

    useState

} from 'react';

import {

    message,
    Modal,
    Button

} from 'antd';

import {

    CheckCircleFilled,
    CloseOutlined

} from '@ant-design/icons';

import {

    useRouter

} from 'next/navigation';

import Sidebar
    from '@/components/layout/Sidebar';

import Header
    from '@/components/layout/Header';

import CreateOrderForm
    from '@/components/orders/CreateOrderForm';

import Step2Packages
    from '@/components/orders/Step2Packages';

import { createOrder } from '@/services/orders.service';

export default function CreateOrderPage() {

    const router =
        useRouter();

    const [

        step,

        setStep

    ] = useState(1);

    const [

        modalOpen,

        setModalOpen

    ] = useState(false);

    const initialData = {

        customer: {

            firstName: '',

            lastName: '',

            email: '',

            phone: ''

        },

        delivery: {

            pickupAddress: '',

            address: '',

            department: '',

            municipality: '',

            reference: ''

        },

        scheduledDate: '',

        instructions: '',

        packages: [],

        serviceType: 'STANDARD',

        expectedAmount: 0

    };

    const [

        orderData,

        setOrderData

    ] = useState(initialData);

    const submitOrder =
        async () => {

            try {

                console.log(

                    'Datos enviados:',

                    orderData
                );

                await createOrder(

                    orderData
                );

                message.success(

                    'Orden creada correctamente'
                );

                setModalOpen(true);

            }

            catch (

            error

            ) {

                console.log(
                    error
                );

                message.error(

                    'Error al crear orden'
                );

            }

        };

    const handleCreateAnother = () => {

        setOrderData(initialData);

        setStep(1);

        setModalOpen(false);

    };

    const handleGoHome = () => {

        router.push('/orders');

    };

    return (

        <div

            style={{

                display: 'flex',

                minHeight: '100vh',

                background:
                    '#FAFAFA'

            }}

        >

            <Sidebar />

            <div

                style={{

                    flex: 1,

                    display: 'flex',

                    flexDirection:
                        'column'

                }}

            >

                <Header />

                <div

                    style={{

                        padding:
                            '32px 40px'

                    }}

                >

                    {

                        step === 1 ? (

                            <CreateOrderForm

                                data={
                                    orderData
                                }

                                setData={
                                    setOrderData
                                }

                                onNext={() =>

                                    setStep(2)

                                }

                            />

                        ) : (

                            <Step2Packages

                                data={
                                    orderData
                                }

                                setData={
                                    setOrderData
                                }

                                onBack={() =>

                                    setStep(1)

                                }

                                onNext={
                                    submitOrder
                                }

                            />

                        )

                    }

                </div>

            </div>

            {/* MODAL */}

            <Modal

                open={modalOpen}

                footer={null}

                closable={false}

                centered

                width={620}

                styles={{

                    content: {

                        borderRadius: '24px',
                        padding: '40px'

                    }

                }}

            >

                <div

                    style={{

                        position: 'relative',
                        textAlign: 'center'

                    }}

                >

                    {/* CLOSE */}

                    <CloseOutlined

                        onClick={() =>
                            setModalOpen(false)
                        }

                        style={{

                            position: 'absolute',
                            right: 0,
                            top: 0,
                            fontSize: '22px',
                            color: '#555',
                            cursor: 'pointer'

                        }}

                    />

                    {/* ICON */}

                    <div

                        style={{

                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            background: '#EAF7F0',
                            margin: '0 auto 30px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'

                        }}

                    >

                        <CheckCircleFilled

                            style={{

                                fontSize: '55px',
                                color: '#1F6B5C'

                            }}

                        />

                    </div>

                    {/* TITLE */}

                    <h2

                        style={{

                            fontSize: '42px',
                            fontWeight: 300,
                            color: '#3A3A3A',
                            marginBottom: '10px'

                        }}

                    >

                        Orden <strong>enviada</strong>

                    </h2>

                    {/* TEXT */}

                    <p

                        style={{

                            fontSize: '26px',
                            color: '#5F5F5F',
                            marginBottom: '40px'

                        }}

                    >

                        La orden ha sido creada y enviada, puedes

                    </p>

                    {/* BUTTONS */}

                    <div

                        style={{

                            display: 'flex',
                            gap: '16px'

                        }}

                    >

                        <Button

                            block

                            size='large'

                            onClick={handleGoHome}

                            style={{

                                height: '58px',
                                borderRadius: '14px',
                                fontWeight: 600,
                                fontSize: '24px'

                            }}

                        >

                            Ir a inicio

                        </Button>

                        <Button

                            type='primary'

                            block

                            size='large'

                            onClick={handleCreateAnother}

                            style={{

                                height: '58px',
                                borderRadius: '14px',
                                background: '#3554D1',
                                fontWeight: 600,
                                fontSize: '24px'

                            }}

                        >

                            Crear otra

                        </Button>

                    </div>

                </div>

            </Modal>

        </div>

    );

}