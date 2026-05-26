'use client';

import {

    useEffect,
    useState

} from 'react';

import {

    Table,
    Button,
    DatePicker,
    Spin,
    Empty,
    Checkbox

} from 'antd';

import {

    CalendarOutlined,
    WalletOutlined

} from '@ant-design/icons';

import Sidebar
    from '@/components/layout/Sidebar';

import Header
    from '@/components/layout/Header';

import {

    getOrders

} from '../../services/orders.service';

export default function OrdersPage() {

    const [

        orders,
        setOrders

    ] = useState<any[]>([]);

    const [

        loading,
        setLoading

    ] = useState(true);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const response =
                await getOrders();

            setOrders(
                response.data.data || []
            );

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const tableData = orders.map(

        (

            order,
            index

        ) => ({

            key: index,

            orderNumber:
                order._id?.slice(-7),

            name:
                order.customer?.firstName,

            lastname:
                order.customer?.lastName,

            department:
                order.delivery?.department,

            municipality:
                order.delivery?.municipality,

            packages:
                order.packages?.length || 0

        })

    );

    const columns = [

        {

            title: <Checkbox />,

            dataIndex: 'check',

            width: 50,

            render: () => <Checkbox />

        },

        {

            title: 'No. de orden',

            dataIndex: 'orderNumber'

        },

        {

            title: 'Nombre',

            dataIndex: 'name'

        },

        {

            title: 'Apellidos',

            dataIndex: 'lastname'

        },

        {

            title: 'Departamento',

            dataIndex: 'department'

        },

        {

            title: 'Municipio',

            dataIndex: 'municipality'

        },

        {

            title: 'Paquetes en orden',

            dataIndex: 'packages',

            render: (value: number) => (

                <div

                    style={{

                        background: '#EEF9EE',

                        color: '#67B567',

                        width: '28px',

                        height: '28px',

                        borderRadius: '8px',

                        display: 'flex',

                        alignItems: 'center',

                        justifyContent: 'center',

                        fontWeight: 600,

                        fontSize: '13px'

                    }}

                >

                    {value}

                </div>

            )

        }

    ];

    return (

        <div

            style={{

                display: 'flex',
                minHeight: '100vh',
                background: '#F5F5F5'

            }}

        >

            <Sidebar />

            <div

                style={{

                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column'

                }}

            >

                <Header />

                <div

                    style={{

                        padding: '30px 35px'

                    }}

                >

                    {/* TOP BAR */}

                    <div

                        style={{

                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '35px'

                        }}

                    >

                        <h1

                            style={{

                                fontSize: '38px',
                                fontWeight: 700,
                                color: '#1D2259',
                                margin: 0

                            }}

                        >

                            Mis envíos

                        </h1>

                        <div

                            style={{

                                display: 'flex',
                                alignItems: 'center',
                                gap: '14px'

                            }}

                        >

                            {/* MONTO */}

                            <div

                                style={{

                                    background: '#DFF4EE',
                                    height: '40px',
                                    padding: '0 14px',
                                    borderRadius: '6px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    color: '#246B63',
                                    fontWeight: 500,
                                    fontSize: '14px'

                                }}

                            >

                                

                            </div>

                        </div>

                    </div>

                    {/* FILTERS */}

                    <div

                        style={{

                            display: 'flex',
                            gap: '12px',
                            marginBottom: '22px',
                            alignItems: 'center'

                        }}

                    >

                        <DatePicker.RangePicker

                            placeholder={[
                                'Enero - Julio',
                                ''
                            ]}

                            suffixIcon={

                                <CalendarOutlined />

                            }

                            style={{

                                height: '42px',
                                borderRadius: '8px',
                                width: '210px'

                            }}

                        />

                        <Button

                            type='primary'

                            style={{

                                height: '42px',
                                borderRadius: '8px',
                                background: '#3554D1',
                                fontWeight: 600,
                                paddingInline: '22px'

                            }}

                        >

                            Buscar

                        </Button>

                        <Button

                            style={{

                                height: '42px',
                                borderRadius: '8px',
                                fontWeight: 500,
                                paddingInline: '22px'

                            }}

                        >

                            Descargar órdenes

                        </Button>

                    </div>

                    {/* TABLE */}

                    {

                        loading

                            ?

                            <div

                                style={{

                                    display: 'flex',
                                    justifyContent: 'center',
                                    paddingTop: '80px'

                                }}

                            >

                                <Spin />

                            </div>

                            :

                            tableData.length === 0

                                ?

                                <div

                                    style={{

                                        background: '#fff',
                                        borderRadius: '16px',
                                        padding: '60px'

                                    }}

                                >

                                    <Empty

                                        description='No hay órdenes'

                                    />

                                </div>

                                :

                                <Table

                                    columns={columns}

                                    dataSource={tableData}

                                    pagination={false}

                                    bordered={false}

                                    style={{

                                        background: '#fff',
                                        borderRadius: '16px',
                                        overflow: 'hidden'

                                    }}

                                    rowClassName={() => 'custom-row'}

                                />

                    }

                </div>

            </div>

        </div>

    );

}