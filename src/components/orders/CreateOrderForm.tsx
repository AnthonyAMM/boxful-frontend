'use client';

import {

    Button,
    DatePicker,
    Input,
    InputNumber,
    Switch,
    message

} from 'antd';

import locale from 'antd/es/date-picker/locale/es_ES';

import {

    ArrowRightOutlined

} from '@ant-design/icons';

import {

    useEffect,
    useState

} from 'react';

export default function CreateOrderForm({

    data,
    setData,
    onNext

}: any) {

    const [

        codEnabled,

        setCodEnabled

    ] = useState(

        data.serviceType === 'COD'
    );

    useEffect(() => {

        setData({

            ...data,

            serviceType:

                codEnabled

                    ? 'COD'

                    : 'STANDARD',

            expectedAmount:

                codEnabled

                    ? data.expectedAmount

                    : 0

        });

    }, [codEnabled]);

    const handleNext = () => {

        if (

            !data.delivery.pickupAddress ||
            !data.customer.firstName ||
            !data.customer.lastName ||
            !data.customer.email ||
            !data.customer.phone ||
            !data.delivery.address ||
            !data.delivery.department ||
            !data.delivery.municipality

        ) {

            message.error(

                'Complete todos los campos'

            );

            return;

        }

        onNext();

    };

    return (

        <div>

            <h1

                style={{

                    fontSize: '32px',
                    fontWeight: 700,
                    marginBottom: '8px'

                }}

            >

                Crear un envío

            </h1>

            <p

                style={{

                    color: '#6B7280',
                    marginBottom: '30px'

                }}

            >

                Dale una ventaja competitiva a tu negocio

            </p>

            <div

                style={{

                    background: '#fff',

                    padding: '30px',

                    borderRadius: '16px',

                    border: '1px solid #F0F0F0'

                }}

            >

                <h3

                    style={{

                        fontSize: '22px',
                        fontWeight: 700,
                        marginBottom: '8px'

                    }}

                >

                    Crea una orden

                </h3>

                <div

                    style={{

                        display: 'grid',

                        gridTemplateColumns:

                            '2fr 1fr',

                        gap: '20px',

                        marginTop: '30px'

                    }}

                >

                    <div>

                        <label>

                            Dirección de recolección

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.delivery.pickupAddress

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    delivery: {

                                        ...data.delivery,

                                        pickupAddress:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Fecha programada

                        </label>

                        <DatePicker

                            locale={locale}

                            size='large'

                            style={{

                                width: '100%',
                                height: '45px',
                                borderRadius: '10px'

                            }}

                        />

                    </div>

                </div>

                <div

                    style={{

                        display: 'grid',

                        gridTemplateColumns:

                            '1fr 1fr 1fr',

                        gap: '20px',

                        marginTop: '20px'

                    }}

                >

                    <div>

                        <label>

                            Nombres

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.customer.firstName

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    customer: {

                                        ...data.customer,

                                        firstName:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Apellidos

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.customer.lastName

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    customer: {

                                        ...data.customer,

                                        lastName:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Correo electrónico

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.customer.email

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    customer: {

                                        ...data.customer,

                                        email:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                </div>

                <div

                    style={{

                        display: 'grid',

                        gridTemplateColumns:

                            '1fr 2fr',

                        gap: '20px',

                        marginTop: '20px'

                    }}

                >

                    <div>

                        <label>

                            Teléfono

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.customer.phone

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    customer: {

                                        ...data.customer,

                                        phone:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Dirección destinatario

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.delivery.address

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    delivery: {

                                        ...data.delivery,

                                        address:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                </div>

                <div

                    style={{

                        display: 'grid',

                        gridTemplateColumns:

                            '1fr 1fr 1fr',

                        gap: '20px',

                        marginTop: '20px'

                    }}

                >

                    <div>

                        <label>

                            Departamento

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.delivery.department

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    delivery: {

                                        ...data.delivery,

                                        department:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Municipio

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.delivery.municipality

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    delivery: {

                                        ...data.delivery,

                                        municipality:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                    <div>

                        <label>

                            Punto referencia

                        </label>

                        <Input

                            size='large'

                            style={{

                                height: '45px',
                                borderRadius: '10px'

                            }}

                            value={

                                data.delivery.reference

                            }

                            onChange={(e) => {

                                setData({

                                    ...data,

                                    delivery: {

                                        ...data.delivery,

                                        reference:

                                            e.target.value

                                    }

                                });

                            }}

                        />

                    </div>

                </div>

                <div

                    style={{

                        marginTop: '20px'

                    }}

                >

                    <label>

                        Indicaciones

                    </label>

                    <Input

                        size='large'

                        style={{

                            height: '45px',
                            borderRadius: '10px'

                        }}

                        value={

                            data.instructions

                        }

                        onChange={(e) => {

                            setData({

                                ...data,

                                instructions:

                                    e.target.value

                            });

                        }}

                    />

                </div>

                {/* PCE */}

                <div

                    style={{

                        marginTop: '35px',

                        background: '#FFF1F0',

                        border: '1px solid #FFD6D6',

                        borderRadius: '14px',

                        padding: '25px',

                        display: 'flex',

                        justifyContent: 'space-between',

                        alignItems: 'center'

                    }}

                >

                    <div>

                        <h4

                            style={{

                                marginBottom: '6px'

                            }}

                        >

                            Pago contra entrega (PCE)

                        </h4>

                        <p

                            style={{

                                color: '#6B7280',
                                margin: 0

                            }}

                        >

                            Tu cliente paga el monto que indiques

                        </p>

                    </div>

                    <div

                        style={{

                            display: 'flex',

                            gap: '20px',

                            alignItems: 'center'

                        }}

                    >

                        {

                            codEnabled && (

                                <InputNumber

                                    prefix='$'

                                    min={0}

                                    size='large'

                                    value={

                                        data.expectedAmount

                                    }

                                    onChange={(value) => {

                                        setData({

                                            ...data,

                                            expectedAmount:

                                                Number(value)

                                        });

                                    }}

                                    style={{

                                        height: '45px',
                                        borderRadius: '10px'

                                    }}

                                />

                            )

                        }

                        <Switch

                            checked={

                                codEnabled

                            }

                            onChange={

                                setCodEnabled
                            }

                        />

                    </div>

                </div>

                <div

                    style={{

                        display: 'flex',

                        justifyContent: 'end',

                        marginTop: '35px'

                    }}

                >

                    <Button

                        type='primary'

                        size='large'

                        icon={

                            <ArrowRightOutlined />

                        }

                        iconPosition='end'

                        onClick={handleNext}

                        style={{

                            height: '48px',

                            borderRadius: '12px',

                            paddingInline: '30px',

                            background: '#3554D1',

                            fontWeight: 600

                        }}

                    >

                        Siguiente

                    </Button>

                </div>

            </div>

        </div>

    );

}