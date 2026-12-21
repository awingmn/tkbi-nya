if (window.tailwind) {
            tailwind.config = {
                theme: {
                    extend: {
                        fontFamily: {
                            sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
                        },
                        colors: {
                            tealBrand: {
                                DEFAULT: '#006072',
                                dark: '#004856',
                                mid: '#00796B',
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
