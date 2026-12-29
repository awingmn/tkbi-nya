if (window.tailwind) {
            tailwind.config = {
                theme: {
                    extend: {
                        fontFamily: {
                            sans: ['Lato', 'sans-serif'],
                            display: ['Lato', 'sans-serif'],
                        },
                        colors: {
                            tealBrand: {
                                DEFAULT: '#006072',
                                dark: '#004856',
                                mid: '#008080',
                                light: '#0D9488',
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
