/**
 * Lista oficial de invitados — XV Años de Jesús David
 * Fuente única compartida entre index.html, XV_Jesus_David_Estilo_Vaquero.html y lista_enlaces_invitados.html.
 *
 * Para editar un nombre o cambiar la cantidad de pases, modifica únicamente la fila correspondiente aquí
 * (o actualiza el Excel y ejecuta el skill invitacion-xv-vaquero).
 */
(function (global) {
  'use strict';

  const INVITADOS_XV = [
    { id: 1,  codigo: '1-cazarez-gomez',                tipo: 'FAMILIA',  nombreOriginal: 'CAZAREZ GOMEZ',                pases: 4 },
    { id: 2,  codigo: '2-david-gayosso-vargas',         tipo: 'PERSONAL', nombreOriginal: 'DAVID GAYOSSO VARGAS',         pases: 1 },
    { id: 3,  codigo: '3-irma-torres-licona',           tipo: 'PERSONAL', nombreOriginal: 'IRMA TORRES LICONA',           pases: 1 },
    { id: 4,  codigo: '4-gayosso-gayosso',              tipo: 'FAMILIA',  nombreOriginal: 'GAYOSSO GAYOSSO',              pases: 4 },
    { id: 5,  codigo: '5-dorita-lopez-juarez',          tipo: 'PERSONAL', nombreOriginal: 'DORITA LOPEZ JUAREZ',          pases: 1 },
    { id: 6,  codigo: '6-ruben-morales-lopez',          tipo: 'PERSONAL', nombreOriginal: 'RUBEN MORALES LOPEZ',          pases: 1 },
    { id: 7,  codigo: '7-nava-morales',                 tipo: 'FAMILIA',  nombreOriginal: 'NAVA MORALES',                 pases: 4 },
    { id: 8,  codigo: '8-cesar-morales-y-familia',      tipo: 'FAMILIA',  nombreOriginal: 'CESAR MORALES Y FAMILIA',      pases: 3 },
    { id: 9,  codigo: '9-carlos-morales-y-familia',     tipo: 'FAMILIA',  nombreOriginal: 'CARLOS MORALES Y FAMILIA',     pases: 3 },
    { id: 10, codigo: '10-nelly-morales-y-familia',     tipo: 'FAMILIA',  nombreOriginal: 'NELLY MORALES Y FAMILIA',      pases: 3 },
    { id: 11, codigo: '11-cruz-gayosso',                tipo: 'FAMILIA',  nombreOriginal: 'CRUZ GAYOSSO',                 pases: 5 },
    { id: 12, codigo: '12-gayosso-perez',               tipo: 'FAMILIA',  nombreOriginal: 'GAYOSSO PEREZ',                pases: 4 },
    { id: 13, codigo: '13-gayosso-vargas',              tipo: 'FAMILIA',  nombreOriginal: 'GAYOSSO VARGAS',               pases: 3 },
    { id: 14, codigo: '14-amador-vargas',               tipo: 'FAMILIA',  nombreOriginal: 'AMADOR VARGAS',                pases: 4 },
    { id: 15, codigo: '15-cesar-gayosso-y-familia',     tipo: 'FAMILIA',  nombreOriginal: 'CESAR GAYOSSO Y FAMILIA',      pases: 5 },
    { id: 16, codigo: '16-uribe-gayosso',               tipo: 'FAMILIA',  nombreOriginal: 'URIBE GAYOSSO',                pases: 4 },
    { id: 17, codigo: '17-hernandez-ortega',            tipo: 'FAMILIA',  nombreOriginal: 'HERNANDEZ ORTEGA',             pases: 2 },
    { id: 18, codigo: '18-gabriel-bailon-y-familia',    tipo: 'FAMILIA',  nombreOriginal: 'GABRIEL BAILON Y FAMILIA',     pases: 4 },
    { id: 19, codigo: '19-edgar-garcia',                tipo: 'PERSONAL', nombreOriginal: 'EDGAR GARCIA',                 pases: 2 },
    { id: 20, codigo: '20-alejandro-hernandez',         tipo: 'PERSONAL', nombreOriginal: 'ALEJANDRO HERNANDEZ',          pases: 2 },
    { id: 21, codigo: '21-juan-luis-alavarez',          tipo: 'PERSONAL', nombreOriginal: 'JUAN LUIS ALAVAREZ',           pases: 2 },
    { id: 22, codigo: '22-angel-canales',               tipo: 'PERSONAL', nombreOriginal: 'ANGEL CANALES',                pases: 1 },
    { id: 23, codigo: '23-hugo-vargas',                 tipo: 'PERSONAL', nombreOriginal: 'HUGO VARGAS',                  pases: 4 },
    { id: 24, codigo: '24-angel-cortes',                tipo: 'PERSONAL', nombreOriginal: 'ANGEL CORTES',                 pases: 3 },
    { id: 25, codigo: '25-federico-vazquez-y-familia',  tipo: 'FAMILIA',  nombreOriginal: 'FEDERICO VAZQUEZ Y FAMILIA',   pases: 3 },
    { id: 26, codigo: '26-gayosso-monroy',              tipo: 'FAMILIA',  nombreOriginal: 'GAYOSSO MONROY',               pases: 4 },
    { id: 27, codigo: '27-ortega',                      tipo: 'FAMILIA',  nombreOriginal: 'ORTEGA',                       pases: 4 },
    { id: 28, codigo: '28-pacheco-retama',              tipo: 'FAMILIA',  nombreOriginal: 'PACHECO RETAMA',               pases: 4 },
    { id: 29, codigo: '29-maldonado-vargas',            tipo: 'FAMILIA',  nombreOriginal: 'MALDONADO VARGAS',             pases: 4 },
    { id: 30, codigo: '30-tellez-sanchez',              tipo: 'FAMILIA',  nombreOriginal: 'TELLEZ SANCHEZ',               pases: 6 },
    { id: 31, codigo: '31-benitez-soto',                tipo: 'FAMILIA',  nombreOriginal: 'BENITEZ SOTO',                 pases: 4 },
    { id: 32, codigo: '32-olvera',                      tipo: 'FAMILIA',  nombreOriginal: 'OLVERA',                       pases: 4 },
    { id: 33, codigo: '33-rivera-cordoba',              tipo: 'FAMILIA',  nombreOriginal: 'RIVERA CORDOBA',               pases: 4 },
    { id: 34, codigo: '34-morgado-flores',              tipo: 'FAMILIA',  nombreOriginal: 'MORGADO FLORES',               pases: 3 },
    { id: 35, codigo: '35-morales-barajas',             tipo: 'FAMILIA',  nombreOriginal: 'MORALES BARAJAS',              pases: 4 },
    { id: 36, codigo: '36-rivera-rios',                 tipo: 'FAMILIA',  nombreOriginal: 'RIVERA RIOS',                  pases: 4 },
    { id: 37, codigo: '37-san-martin-flores',           tipo: 'FAMILIA',  nombreOriginal: 'SAN MARTIN FLORES',            pases: 4 },
    { id: 38, codigo: '38-arista-sanchez',              tipo: 'FAMILIA',  nombreOriginal: 'ARISTA SANCHEZ',               pases: 3 },
    { id: 39, codigo: '39-garcia-rosas',                tipo: 'FAMILIA',  nombreOriginal: 'GARCIA ROSAS',                 pases: 3 },
    { id: 40, codigo: '40-juan-ortiz',                  tipo: 'PERSONAL', nombreOriginal: 'JUAN ORTIZ',                   pases: 2 },
    { id: 41, codigo: '41-montiel-alonso',              tipo: 'FAMILIA',  nombreOriginal: 'MONTIEL ALONSO',               pases: 2 },
    { id: 42, codigo: '42-crecencio-juarez',            tipo: 'PERSONAL', nombreOriginal: 'CRECENCIO JUAREZ',             pases: 2 },
    { id: 43, codigo: '43-valeria-garcia-lopez',        tipo: 'PERSONAL', nombreOriginal: 'VALERIA GARCIA LOPEZ',         pases: 2 },
    { id: 44, codigo: '44-javier-islas-islas',          tipo: 'PERSONAL', nombreOriginal: 'JAVIER ISLAS ISLAS',           pases: 1 },
    { id: 45, codigo: '45-franco-hernandez-cano',       tipo: 'PERSONAL', nombreOriginal: 'FRANCO HERNANDEZ CANO',        pases: 1 },
    { id: 46, codigo: '46-francisco-sanchez-hernandez', tipo: 'PERSONAL', nombreOriginal: 'FRANCISCO SANCHEZ HERNANDEZ',  pases: 1 },
    { id: 47, codigo: '47-guillermo-torres-rodriguez',  tipo: 'PERSONAL', nombreOriginal: 'GUILLERMO TORRES RODRIGUEZ',   pases: 1 },
    { id: 48, codigo: '48-irving-duran-martinez',       tipo: 'PERSONAL', nombreOriginal: 'IRVING DURAN MARTINEZ',        pases: 2 },
    { id: 49, codigo: '49-oscar-alonso-ortega',         tipo: 'PERSONAL', nombreOriginal: 'OSCAR ALONSO ORTEGA',          pases: 2 },
    { id: 50, codigo: '50-arreola-ortega',              tipo: 'FAMILIA',  nombreOriginal: 'ARREOLA ORTEGA',               pases: 5 },
    { id: 51, codigo: '51-barrios-amador',              tipo: 'FAMILIA',  nombreOriginal: 'BARRIOS AMADOR',               pases: 2 },
    { id: 52, codigo: '52-lopez-romero',                tipo: 'FAMILIA',  nombreOriginal: 'LOPEZ ROMERO',                 pases: 4 },
    { id: 53, codigo: '53-lopez-rosales',               tipo: 'FAMILIA',  nombreOriginal: 'LOPEZ ROSALES',                pases: 3 },
    { id: 54, codigo: '54-soto-olvera',                 tipo: 'FAMILIA',  nombreOriginal: 'SOTO OLVERA',                  pases: 2 },
    { id: 55, codigo: '55-pacheco-gayosso',             tipo: 'FAMILIA',  nombreOriginal: 'PACHECO GAYOSSO',              pases: 4 },
    { id: 56, codigo: '56-zoe-campos-morales',          tipo: 'PERSONAL', nombreOriginal: 'ZOE CAMPOS MORALES',           pases: 1 },
    { id: 57, codigo: '57-miguel-salas-y-familia',      tipo: 'FAMILIA',  nombreOriginal: 'MIGUEL SALAS Y FAMILIA',       pases: 4 },
    { id: 58, codigo: '58-perea-licona',                tipo: 'FAMILIA',  nombreOriginal: 'PEREA LICONA',                 pases: 4 },
    { id: 59, codigo: '59-sergio-guevara-y-familia',    tipo: 'FAMILIA',  nombreOriginal: 'SERGIO GUEVARA Y FAMILIA',     pases: 3 }
  ];

  const MINOR_WORDS_ES = new Set(['y', 'e', 'de', 'del', 'la', 'las', 'los']);

  function toTitleCaseEs(text) {
    const clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean) return '';
    return clean
      .split(' ')
      .map(function (word, idx) {
        const lower = word.toLowerCase();
        if (idx > 0 && MINOR_WORDS_ES.has(lower)) return lower;
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join(' ');
  }

  function slugifyGuestCode(id, text) {
    const normalized = String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return id + '-' + (normalized || 'invitado');
  }

  function formatInvitadoXV(guest) {
    if (!guest) return null;
    const rawName = String(guest.nombreOriginal || '').trim().replace(/\s+/g, ' ');
    const tipo = String(guest.tipo || 'PERSONAL').trim().toUpperCase() === 'FAMILIA' ? 'FAMILIA' : 'PERSONAL';
    const pases = Math.max(1, Math.floor(Number(guest.pases) || 1));
    const etiquetaPases = pases === 1 ? '1 Persona' : pases + ' Personas';
    const codigo = String(guest.codigo || slugifyGuestCode(guest.id, rawName)).trim();

    let titulo = '';
    let lineas = [];

    if (tipo === 'FAMILIA') {
      if (/^(invitaci[oó]n|invitado|familia)\b/i.test(rawName)) {
        const formatted = toTitleCaseEs(rawName);
        titulo = formatted;
        if (/^familia\s+/i.test(formatted)) {
          lineas = ['Familia', formatted.replace(/^familia\s+/i, '').trim()];
        } else {
          lineas = [formatted];
        }
      } else if (/\s+y\s+familia$/i.test(rawName)) {
        const base = toTitleCaseEs(rawName.replace(/\s+y\s+familia$/i, ''));
        titulo = base + ' y Familia';
        lineas = [base, 'y Familia'];
      } else {
        const apellidos = toTitleCaseEs(rawName);
        titulo = 'Familia ' + apellidos;
        lineas = ['Familia', apellidos];
      }
    } else {
      const formatted = toTitleCaseEs(rawName);
      titulo = formatted;
      if (/\s+y\s+/i.test(formatted)) {
        const idx = formatted.toLowerCase().indexOf(' y ');
        lineas = [
          formatted.slice(0, idx + 2).trim(),
          formatted.slice(idx + 3).trim()
        ];
      } else {
        lineas = [formatted];
      }
    }

    return {
      id: guest.id,
      codigo: codigo,
      tipo: tipo,
      nombreOriginal: rawName,
      pases: pases,
      etiquetaPases: etiquetaPases,
      titulo: titulo,
      lineas: lineas
    };
  }

  function safeDecode(val) {
    try {
      return decodeURIComponent(val);
    } catch (err) {
      return val;
    }
  }

  function buscarInvitadoXV(queryParam) {
    if (!queryParam) return null;
    const normalized = safeDecode(String(queryParam)).trim().toLowerCase();
    if (!normalized) return null;
    for (let i = 0; i < INVITADOS_XV.length; i += 1) {
      const g = INVITADOS_XV[i];
      if (String(g.codigo || '').toLowerCase() === normalized || String(g.id) === normalized) {
        return formatInvitadoXV(g);
      }
    }
    return null;
  }

  global.INVITADOS_XV = INVITADOS_XV;
  global.formatInvitadoXV = formatInvitadoXV;
  global.buscarInvitadoXV = buscarInvitadoXV;
  global.slugifyGuestCode = slugifyGuestCode;
})(typeof window !== 'undefined' ? window : globalThis);
