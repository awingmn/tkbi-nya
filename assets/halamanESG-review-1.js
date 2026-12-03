if (window.tailwind) {
            tailwind.config = {
                theme: {
                    extend: {
                        fontFamily: {
                            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                            display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
                        },
                        colors: {
                            tealBrand: {
                                DEFAULT: '#006072',
                                dark: '#004856',
                                light: '#00A896',
                                soft: '#E6F3F5',
                            },
                            amberAccent: {
                                DEFAULT: '#F59E0B',
                                dark: '#D97706',
                                soft: '#FEF3C7',
                            }
                        }
                    }
                }
            };
        }
