/**
 * Versión del portafolio según la dirección: /es-es/ es la de España y Europa (texto y datos pensados para
 * reclutadores de allá); cualquier otra ruta es la de siempre. No se decide por la ubicación del visitante:
 * eso confundiría a los buscadores. Cada versión se enlaza con la otra.
 */
export const ES_EUROPA: boolean =
  typeof window !== 'undefined' && window.location.pathname.startsWith('/es-es');
