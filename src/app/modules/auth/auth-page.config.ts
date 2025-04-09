export const AUTH_PAGE_CONFIG: Record<string, 
  {
   title: string;
   message: string;
   linkText: string;
   linkTo: string; 
  }> = {
    login: {
      title: 'Inicia sesión',
      message: '¿No tienes una cuenta?',
      linkText: 'Regístrate',
      linkTo: '/auth/register'
    }, 
    register: {
      title: 'Regístrate',
      message: '¿Ya tienes una cuenta?',
      linkText: 'Inicia sesión',
      linkTo: '/auth/login'
    },
    forgot: {
      title: 'Recupera tu contraseña',
      message: 'Volver al inicio de sesión',
      linkText: 'volver',
      linkTo: '/auth/login'
    },
    'reset-password': {
      title: 'Restablece tu contraseña',
      message: 'Volver al inicio de sesión',
      linkText: 'volver',
      linkTo: '/auth/login'
    }
  };