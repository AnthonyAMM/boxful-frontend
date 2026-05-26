'use client';

import Link from 'next/link';

import {

    usePathname

} from 'next/navigation';

import Image from 'next/image';

import {

    PlusOutlined,
    HistoryOutlined

} from '@ant-design/icons';

export default function Sidebar() {

    const pathname =
        usePathname();

    const isActive = (

        route: string

    ) => pathname === route;

    return (

        <div

            style={{

                width: '250px',

                minHeight: '100vh',

                background: '#F8F8F8',

                borderRight:
                    '1px solid #ECECEC',

                padding: '32px 22px',

                display: 'flex',

                flexDirection: 'column'

            }}

        >

            {/* LOGO */}

            <div

                style={{

                    marginBottom: '45px'

                }}

            >

                <Image

                    src='/assets/boxImagen.png'

                    alt='Logo'

                    width={140}

                    height={70}

                    priority

                    style={{

                        objectFit: 'contain'

                    }}

                />

            </div>

            {/* MENU */}

            <span

                style={{

                    fontSize: '12px',

                    fontWeight: 700,

                    color: '#9CA3AF',

                    marginBottom: '18px',

                    letterSpacing: '1px'

                }}

            >

                MENÚ

            </span>

            {/* CREAR ORDEN */}

            <Link

                href='/create-order'

                style={{

                    textDecoration: 'none'

                }}

            >

                <div

                    style={{

                        height: '56px',

                        background:

                            isActive('/create-order')

                                ? '#3554D1'

                                : 'transparent',

                        borderRadius: '14px',

                        display: 'flex',

                        alignItems: 'center',

                        padding: '0 20px',

                        color:

                            isActive('/create-order')

                                ? '#FFFFFF'

                                : '#6B7280',

                        fontWeight: 600,

                        gap: '14px',

                        marginBottom: '12px',

                        transition: '0.2s ease',

                        fontSize: '15px',

                        cursor: 'pointer'

                    }}

                >

                    <PlusOutlined />

                    Crear orden

                </div>

            </Link>

            {/* HISTORIAL */}

            <Link

                href='/orders'

                style={{

                    textDecoration: 'none'

                }}

            >

                <div

                    style={{

                        height: '56px',

                        background:

                            isActive('/orders')

                                ? '#3554D1'

                                : 'transparent',

                        borderRadius: '14px',

                        display: 'flex',

                        alignItems: 'center',

                        padding: '0 20px',

                        color:

                            isActive('/orders')

                                ? '#FFFFFF'

                                : '#6B7280',

                        fontWeight: 600,

                        gap: '14px',

                        transition: '0.2s ease',

                        fontSize: '15px',

                        cursor: 'pointer'

                    }}

                >

                    <HistoryOutlined />

                    Historial

                </div>

            </Link>

        </div>

    );

}