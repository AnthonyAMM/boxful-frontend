'use client';

import {

    useEffect,
    useState

} from 'react';

import {

    usePathname

} from 'next/navigation';

export default function Header() {

    const [

        userName,

        setUserName

    ] = useState('');

    const pathname =
        usePathname();

    useEffect(() => {

        const storedName =

            localStorage.getItem(

                'userName'

            );

        if (storedName) {

            setUserName(

                storedName

            );

        }

    }, []);

    const getTitle = () => {

        switch (pathname) {

            case '/create-order':

                return 'Crear orden';

            case '/orders':

                return 'Historial';

            default:

                return 'Dashboard';

        }

    };

    return (

        <div

            style={{

                height: '74px',

                width: '100%',

                background: '#FFFFFF',

                borderBottom:
                    '1px solid #F0F0F0',

                display: 'flex',

                alignItems: 'center',

                justifyContent:
                    'space-between',

                padding: '0 32px'

            }}

        >

            {/* TITLE */}

            <h1

                style={{

                    fontSize: '26px',

                    fontWeight: 700,

                    color: '#111827',

                    margin: 0

                }}

            >

                {getTitle()}

            </h1>

            {/* USER */}

            <div

                style={{

                    display: 'flex',

                    alignItems: 'center',

                    gap: '12px'

                }}

            >

                {/* AVATAR */}

                <div

                    style={{

                        width: '42px',

                        height: '42px',

                        borderRadius: '50%',

                        background: '#3554D1',

                        color: '#FFFFFF',

                        display: 'flex',

                        alignItems: 'center',

                        justifyContent: 'center',

                        fontWeight: 700,

                        fontSize: '15px',

                        textTransform: 'uppercase'

                    }}

                >

                    {

                        userName

                            ?.charAt(0)

                    }

                </div>

                {/* NAME */}

                <span

                    style={{

                        fontSize: '15px',

                        fontWeight: 600,

                        color: '#111827'

                    }}

                >

                    {userName}

                </span>

            </div>

        </div>

    );

}