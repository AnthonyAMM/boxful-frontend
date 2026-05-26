'use client';

import {

    useState

} from 'react';

import {

    Button,
    Input,
    message,
    Empty

} from 'antd';

import {

    ArrowLeftOutlined,
    ArrowRightOutlined,
    DeleteOutlined,
    PlusOutlined

} from '@ant-design/icons';

export default function Step2Packages({

    data,
    setData,
    onBack,
    onNext

}: any) {

    const [

        current,
        setCurrent

    ] = useState({

        content: '',
        weight: '',
        length: '',
        width: '',
        height: ''

    });

    const validatePackage = () => {

        if (

            !current.content.trim()

        ) {

            message.error(

                'Ingrese el contenido del paquete'

            );

            return false;

        }

        if (

            !current.weight

        ) {

            message.error(

                'Ingrese el peso del paquete'

            );

            return false;

        }

        if (

            !current.length

        ) {

            message.error(

                'Ingrese el largo del paquete'

            );

            return false;

        }

        if (

            !current.width

        ) {

            message.error(

                'Ingrese el ancho del paquete'

            );

            return false;

        }

        if (

            !current.height

        ) {

            message.error(

                'Ingrese el alto del paquete'

            );

            return false;

        }

        return true;

    };

    const addPackage = () => {

        if (

            !validatePackage()

        ) return;

        setData({

            ...data,

            packages: [

                ...data.packages,

                {

                    ...current,

                    weight:
                        Number(current.weight),

                    length:
                        Number(current.length),

                    width:
                        Number(current.width),

                    height:
                        Number(current.height)

                }

            ]

        });

        message.success(

            'Paquete agregado'

        );

        setCurrent({

            content: '',
            weight: '',
            length: '',
            width: '',
            height: ''

        });

    };

    const removePackage = (

        index: number

    ) => {

        setData({

            ...data,

            packages:

                data.packages.filter(

                    (

                        _: any,
                        i: number

                    ) =>

                        i !== index

                )

        });

    };

    const handleSubmit = () => {

        if (

            data.packages.length === 0

        ) {

            message.error(

                'Debe agregar al menos un paquete antes de enviar'

            );

            return;

        }

        onNext();

    };

    return (

        <div>

            {/* TITLES */}

            <h1

                style={{

                    fontSize: '32px',
                    fontWeight: 700,
                    color: '#111827',
                    marginBottom: '4px'

                }}

            >

                Crear un envío

            </h1>

            <p

                style={{

                    color: '#6B7280',
                    marginBottom: '30px',
                    fontSize: '15px'

                }}

            >

                Agrega tus productos

            </p>

            {/* CARD */}

            <div

                style={{

                    background: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '35px',
                    border: '1px solid #F0F0F0'

                }}

            >

                <h3

                    style={{

                        fontSize: '20px',
                        fontWeight: 700,
                        color: '#111827',
                        marginBottom: '25px'

                    }}

                >

                    Agrega tus productos

                </h3>

                {/* FORM PACKAGE */}

                <div

                    style={{

                        background: '#FAFAFA',
                        border: '1px solid #EEEEEE',
                        borderRadius: '16px',
                        padding: '25px',
                        marginBottom: '25px'

                    }}

                >

                    <div

                        style={{

                            display: 'grid',

                            gridTemplateColumns:
                                'repeat(5, 1fr)',

                            gap: '14px',

                            marginBottom: '18px'

                        }}

                    >

                        <div>

                            <label

                                style={{

                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 500,
                                    color: '#374151'

                                }}

                            >

                                Largo

                            </label>

                            <Input

                                size='large'

                                placeholder='0'

                                value={current.length}

                                onChange={(e) =>

                                    setCurrent({

                                        ...current,

                                        length:
                                            e.target.value

                                    })

                                }

                                style={{

                                    height: '48px',
                                    borderRadius: '10px'

                                }}

                            />

                        </div>

                        <div>

                            <label

                                style={{

                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 500,
                                    color: '#374151'

                                }}

                            >

                                Alto

                            </label>

                            <Input

                                size='large'

                                placeholder='0'

                                value={current.height}

                                onChange={(e) =>

                                    setCurrent({

                                        ...current,

                                        height:
                                            e.target.value

                                    })

                                }

                                style={{

                                    height: '48px',
                                    borderRadius: '10px'

                                }}

                            />

                        </div>

                        <div>

                            <label

                                style={{

                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 500,
                                    color: '#374151'

                                }}

                            >

                                Ancho

                            </label>

                            <Input

                                size='large'

                                placeholder='0'

                                value={current.width}

                                onChange={(e) =>

                                    setCurrent({

                                        ...current,

                                        width:
                                            e.target.value

                                    })

                                }

                                style={{

                                    height: '48px',
                                    borderRadius: '10px'

                                }}

                            />

                        </div>

                        <div>

                            <label

                                style={{

                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 500,
                                    color: '#374151'

                                }}

                            >

                                Peso

                            </label>

                            <Input

                                size='large'

                                placeholder='0'

                                value={current.weight}

                                onChange={(e) =>

                                    setCurrent({

                                        ...current,

                                        weight:
                                            e.target.value

                                    })

                                }

                                style={{

                                    height: '48px',
                                    borderRadius: '10px'

                                }}

                            />

                        </div>

                        <div>

                            <label

                                style={{

                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 500,
                                    color: '#374151'

                                }}

                            >

                                Contenido

                            </label>

                            <Input

                                size='large'

                                placeholder='Describe el contenido'

                                value={current.content}

                                onChange={(e) =>

                                    setCurrent({

                                        ...current,

                                        content:
                                            e.target.value

                                    })

                                }

                                style={{

                                    height: '48px',
                                    borderRadius: '10px'

                                }}

                            />

                        </div>

                    </div>

                    <div

                        style={{

                            display: 'flex',
                            justifyContent: 'flex-end'

                        }}

                    >

                        <Button

                            icon={<PlusOutlined />}

                            onClick={
                                addPackage
                            }

                            style={{

                                height: '45px',
                                paddingInline: '28px',
                                borderRadius: '12px',
                                fontWeight: 600

                            }}

                        >

                            Agregar

                        </Button>

                    </div>

                </div>

                {/* PACKAGE LIST */}

                {

                    data.packages.length === 0 ? (

                        <div

                            style={{

                                padding: '20px 0'

                            }}

                        >

                            <Empty

                                description='No hay paquetes agregados'

                            />

                        </div>

                    ) : (

                        data.packages.map(

                            (

                                item: any,
                                index: number

                            ) => (

                                <div

                                    key={index}

                                    style={{

                                        border:
                                            '1px solid #E5E7EB',

                                        borderRadius:
                                            '16px',

                                        padding:
                                            '22px',

                                        marginBottom:
                                            '18px',

                                        background:
                                            '#FFFFFF',

                                        display: 'grid',

                                        gridTemplateColumns:
                                            '2fr 2fr 1fr 1fr 1fr auto',

                                        gap: '18px',

                                        alignItems:
                                            'center'

                                    }}

                                >

                                    <div>

                                        <span

                                            style={{

                                                fontSize: '13px',
                                                color: '#6B7280',
                                                display: 'block',
                                                marginBottom: '6px'

                                            }}

                                        >

                                            Peso

                                        </span>

                                        <Input

                                            value={`${item.weight} lb`}

                                            readOnly

                                            size='large'

                                            style={{

                                                borderRadius: '10px',
                                                height: '45px'

                                            }}

                                        />

                                    </div>

                                    <div>

                                        <span

                                            style={{

                                                fontSize: '13px',
                                                color: '#6B7280',
                                                display: 'block',
                                                marginBottom: '6px'

                                            }}

                                        >

                                            Contenido

                                        </span>

                                        <Input

                                            value={item.content}

                                            readOnly

                                            size='large'

                                            style={{

                                                borderRadius: '10px',
                                                height: '45px'

                                            }}

                                        />

                                    </div>

                                    <div>

                                        <span

                                            style={{

                                                fontSize: '13px',
                                                color: '#6B7280',
                                                display: 'block',
                                                marginBottom: '6px'

                                            }}

                                        >

                                            Largo

                                        </span>

                                        <Input

                                            value={item.length}

                                            readOnly

                                            size='large'

                                            style={{

                                                borderRadius: '10px',
                                                height: '45px'

                                            }}

                                        />

                                    </div>

                                    <div>

                                        <span

                                            style={{

                                                fontSize: '13px',
                                                color: '#6B7280',
                                                display: 'block',
                                                marginBottom: '6px'

                                            }}

                                        >

                                            Alto

                                        </span>

                                        <Input

                                            value={item.height}

                                            readOnly

                                            size='large'

                                            style={{

                                                borderRadius: '10px',
                                                height: '45px'

                                            }}

                                        />

                                    </div>

                                    <div>

                                        <span

                                            style={{

                                                fontSize: '13px',
                                                color: '#6B7280',
                                                display: 'block',
                                                marginBottom: '6px'

                                            }}

                                        >

                                            Ancho

                                        </span>

                                        <Input

                                            value={item.width}

                                            readOnly

                                            size='large'

                                            style={{

                                                borderRadius: '10px',
                                                height: '45px'

                                            }}

                                        />

                                    </div>

                                    <DeleteOutlined

                                        onClick={() =>

                                            removePackage(

                                                index

                                            )

                                        }

                                        style={{

                                            color: '#FF4D4F',
                                            fontSize: '20px',
                                            cursor: 'pointer',
                                            marginTop: '25px'

                                        }}

                                    />

                                </div>

                            )

                        )

                    )

                }

                {/* FOOTER BUTTONS */}

                <div

                    style={{

                        display: 'flex',

                        justifyContent:
                            'space-between',

                        marginTop: '40px'

                    }}

                >

                    <Button

                        icon={
                            <ArrowLeftOutlined />
                        }

                        onClick={
                            onBack
                        }

                        style={{

                            height: '48px',
                            paddingInline: '28px',
                            borderRadius: '12px',
                            fontWeight: 600

                        }}

                    >

                        Regresar

                    </Button>

                    <Button

                        type='primary'

                        icon={

                            <ArrowRightOutlined />

                        }

                        iconPosition='end'

                        onClick={
                            handleSubmit
                        }

                        style={{

                            height: '48px',
                            paddingInline: '35px',
                            borderRadius: '12px',
                            background: '#3554D1',
                            fontWeight: 600

                        }}

                    >

                        Enviar

                    </Button>

                </div>

            </div>

        </div>

    );

}