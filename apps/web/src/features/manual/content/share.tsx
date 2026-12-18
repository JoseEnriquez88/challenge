import { List, Note, P, Steps, TryIt } from '../components/blocks';
import type { ManualChapter } from '../types';

export const context: ManualChapter = {
  slug: 'contexto-con-ia',
  title: 'Contexto con IA',
  group: 'Entender y compartir',
  summary: 'Un resumen, datos curiosos y contexto histórico de cualquier imagen.',
  sections: [
    {
      id: 'generar',
      title: 'Pedir el contexto',
      body: (
        <>
          <Steps
            items={[
              'Con la sesión iniciada, abre el detalle de una imagen.',
              'Pulsa «Generar contexto» y espera unos segundos.',
            ]}
          />
          <P>
            Si alguien ya lo pidió para esa imagen, aparece directamente. La IA puede equivocarse:
            contrasta lo importante con los datos de la NASA que se muestran arriba.
          </P>
        </>
      ),
    },
  ],
};

export const compare: ManualChapter = {
  slug: 'comparar',
  title: 'Comparar imágenes',
  group: 'Entender y compartir',
  summary: 'De 2 a 4 imágenes lado a lado, con un análisis opcional de la IA.',
  sections: [
    {
      id: 'elegir',
      title: 'Elegir las imágenes',
      body: (
        <>
          <Steps
            items={[
              'Pulsa «Comparar» en cada imagen. Puedes elegirlas desde distintas búsquedas y colecciones.',
              'Abajo aparece una barra con las elegidas. «Vaciar» la limpia.',
              'Con dos o más, pulsa «Ver comparación».',
            ]}
          />
          <P>La selección se pierde si recargas la página.</P>
        </>
      ),
    },
    {
      id: 'analizar',
      title: 'Ver la comparación',
      body: (
        <>
          <List
            items={[
              'Las imágenes se muestran lado a lado, con una tabla de sus datos.',
              'Con dos imágenes, el control deslizante de «Superponer» permite pasar de una a otra.',
              '«Analizar con IA» describe parecidos y diferencias. Requiere sesión.',
            ]}
          />
          <TryIt links={[['Explorar imágenes', '/explorar']]} />
        </>
      ),
    },
  ],
};

export const pdf: ManualChapter = {
  slug: 'exportar-pdf',
  title: 'Exportar a PDF',
  group: 'Entender y compartir',
  summary: 'Una portada y una ficha por imagen, para llevar una colección fuera de la aplicación.',
  sections: [
    {
      id: 'descargar',
      title: 'Descargar el PDF',
      body: (
        <>
          <Steps
            items={[
              'Abre una colección y pulsa «Exportar PDF».',
              'Elige «Incluir mis notas» y «Incluir el contexto con IA ya generado».',
              'Pulsa «Descargar PDF». Puede tardar un minuto.',
            ]}
          />
          <Note title="Máximos">
            Se incluyen las primeras 30 imágenes de la colección, aunque haya un filtro por tags. Se
            puede generar un PDF a la vez y 5 por hora.
          </Note>
        </>
      ),
    },
  ],
};

export const exhibition: ManualChapter = {
  slug: 'exhibiciones',
  title: 'Exhibiciones',
  group: 'Entender y compartir',
  summary: 'Convierte una colección en un recorrido público que se ve sin cuenta.',
  sections: [
    {
      id: 'preparar',
      title: 'Preparar y publicar',
      body: (
        <Steps
          items={[
            'Abre una colección que tenga de 3 a 12 imágenes y pulsa «Exhibición».',
            'Escribe el título, la introducción y un texto por imagen, o pulsa «Proponer con IA». La propuesta reemplaza lo que hayas escrito.',
            'Ordena las imágenes con «Subir» y «Bajar».',
            'Revisa el resultado en «Vista previa».',
            'Pulsa «Publicar». Si sales antes, el borrador se pierde.',
          ]}
        />
      ),
    },
    {
      id: 'compartir',
      title: 'Compartir, actualizar y retirar',
      body: (
        <>
          <List
            items={[
              '«Copiar enlace» copia la dirección pública. Cualquiera que la tenga puede verla.',
              'Los cambios en la colección no se ven en la exhibición hasta pulsar «Publicar cambios».',
              '«Retirar» desactiva el enlace de inmediato. La colección no cambia.',
              'Tus notas y tus tags no se publican.',
            ]}
          />
          <TryIt links={[['Ver un ejemplo', '/exhibiciones/demo-marte-con-curiosity']]} />
        </>
      ),
    },
  ],
};
