import { List, Note, P, Steps, Table, TryIt } from '../components/blocks';
import type { ManualChapter } from '../types';

export const introduction: ManualChapter = {
  slug: 'introduccion',
  title: 'Qué es Órbita',
  group: 'Empezar',
  summary:
    'Una aplicación para buscar imágenes de la NASA, guardarlas en colecciones y entenderlas con ayuda de la inteligencia artificial.',
  sections: [
    {
      id: 'que-puedes-hacer',
      title: 'Qué puedes hacer',
      body: (
        <Table
          head={['Acción', '¿Necesita cuenta?']}
          rows={[
            ['Buscar en el Archivo NASA y en los rovers de Marte', 'No'],
            ['Ver el detalle de una imagen y comparar varias', 'No'],
            ['Ver una exhibición publicada', 'No'],
            ['Buscar describiendo lo que quieres ver', 'Sí'],
            ['Guardar, anotar y ordenar imágenes en colecciones', 'Sí'],
            ['Pedir textos a la IA y usar tags', 'Sí'],
            ['Exportar a PDF y publicar exhibiciones', 'Sí'],
          ]}
        />
      ),
    },
    {
      id: 'moverse',
      title: 'Cómo moverse',
      body: (
        <>
          <P>El menú superior de la aplicación tiene:</P>
          <List
            items={[
              '«Inicio»: un buscador rápido y accesos a lo principal.',
              '«Explorar»: las tres formas de buscar.',
              '«Colecciones»: lo que has guardado.',
              '«Manual»: estas páginas.',
              '«Iniciar sesión» y «Crear cuenta», o tu nombre cuando ya has iniciado sesión.',
            ]}
          />
          <TryIt
            links={[
              ['Ir al inicio', '/'],
              ['Ir a explorar', '/explorar'],
            ]}
          />
        </>
      ),
    },
  ],
};

export const account: ManualChapter = {
  slug: 'cuenta',
  title: 'Tu cuenta',
  group: 'Empezar',
  summary: 'Cómo registrarte, entrar, probar sin registrarte y salir.',
  sections: [
    {
      id: 'registro',
      title: 'Crear una cuenta',
      body: (
        <>
          <Steps
            items={[
              'Pulsa «Crear cuenta» en el menú.',
              'Escribe el «Nombre visible», el «Correo electrónico» y una contraseña de al menos 10 caracteres.',
              'Pulsa «Crear cuenta».',
            ]}
          />
          <TryIt links={[['Crear cuenta', '/registro']]} />
        </>
      ),
    },
    {
      id: 'ingreso',
      title: 'Iniciar sesión',
      body: (
        <>
          <Steps
            items={[
              'Pulsa «Iniciar sesión» en el menú.',
              'Escribe tu correo electrónico y tu contraseña.',
              'Pulsa «Iniciar sesión».',
            ]}
          />
          <Note title="Probar sin registrarte">
            En la pantalla de inicio de sesión, «Entrar con la cuenta demo» abre una cuenta que ya
            tiene colecciones. Aparece cuando está habilitada. Es compartida: otras personas ven los
            mismos datos.
          </Note>
          <P>No hay recuperación de contraseña: guárdala en un lugar seguro.</P>
          <TryIt links={[['Ir al inicio de sesión', '/login']]} />
        </>
      ),
    },
    {
      id: 'salir',
      title: 'Cerrar sesión',
      body: (
        <Steps items={['Pulsa tu nombre en el menú.', 'En «Tu cuenta», pulsa «Cerrar sesión».']} />
      ),
    },
  ],
};
