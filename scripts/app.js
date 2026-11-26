/* ============================================================
 * TECHSTORE - CRUD Y CONSULTAS DINÁMICAS
 * HTML + CSS + JavaScript (vanilla)
 * Base de datos simulada con localStorage
 * Esquema tomado de techstore_creacion_tablas.sql
 * Datos cargados desde data.js (techstore_base_datos.xlsx)
 * ============================================================ */

/* ============================================================
 * 1. CONFIGURACIÓN DE TABLAS (basada en el SQL)
 *    - primary:    clave primaria
 *    - auto:       ID autogenerado al crear
 *    - show:       se muestra en la tabla (false = oculto)
 *    - source:     select que referencia otra tabla (FK)
 *    - computed:   se calcula automáticamente (no va en form)
 * ============================================================ */
const TABLES = {
  sucursales: {
    label: 'Sucursales',
    fields: [
      { name: 'id_sucursal', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'nombre', label: 'Nombre', type: 'text', required: true, show: true },
      { name: 'direccion', label: 'Dirección', type: 'text', required: true, show: false },
      { name: 'ciudad', label: 'Ciudad', type: 'text', required: true, show: true },
      { name: 'departamento', label: 'Departamento', type: 'text', required: true, show: true },
      { name: 'codigo_postal', label: 'Código Postal', type: 'text', required: true, show: false },
      { name: 'telefono', label: 'Teléfono', type: 'text', required: true, show: true }
    ]
  },

  categorias: {
    label: 'Categorías',
    fields: [
      { name: 'id_categoria', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'nombre', label: 'Nombre', type: 'text', required: true, show: true },
      { name: 'descripcion', label: 'Descripción', type: 'textarea', show: true }
    ]
  },

  productos: {
    label: 'Productos',
    fields: [
      { name: 'id_producto', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'nombre', label: 'Nombre', type: 'text', required: true, show: true },
      { name: 'marca', label: 'Marca', type: 'text', required: true, show: true },
      { name: 'modelo', label: 'Modelo', type: 'text', required: true, show: false },
      { name: 'precio', label: 'Precio', type: 'number', step: '0.01', required: true, show: true },
      { name: 'stock', label: 'Stock', type: 'number', required: true, show: true },
      { name: 'id_categoria', label: 'Categoría', type: 'select', source: 'categorias', sourceLabel: 'nombre', required: true, show: true },
      { name: 'descripcion', label: 'Descripción', type: 'textarea', show: false }
    ]
  },

  clientes: {
    label: 'Clientes',
    fields: [
      { name: 'id_cliente', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'nombre_completo', label: 'Nombre', type: 'text', required: true, show: true },
      { name: 'tipo_documento', label: 'Tipo Doc.', type: 'select', options: ['CC', 'CE', 'NIT', 'TI', 'PP'], required: true, show: true },
      { name: 'numero_documento', label: 'N° Documento', type: 'text', required: true, show: true },
      { name: 'email', label: 'Email', type: 'email', required: true, show: true },
      { name: 'telefono', label: 'Teléfono', type: 'text', required: true, show: true },
      { name: 'ciudad', label: 'Ciudad', type: 'text', required: true, show: true },
      { name: 'direccion', label: 'Dirección', type: 'text', required: true, show: false },
      { name: 'fecha_registro', label: 'Fecha Registro', type: 'date', required: true, show: true }
    ]
  },

  vendedores: {
    label: 'Vendedores',
    fields: [
      { name: 'id_vendedor', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'nombre_completo', label: 'Nombre', type: 'text', required: true, show: true },
      { name: 'email', label: 'Email', type: 'email', required: true, show: true },
      { name: 'telefono', label: 'Teléfono', type: 'text', required: true, show: true },
      { name: 'sucursal', label: 'Sucursal', type: 'text', required: true, show: true },
      { name: 'fecha_contratacion', label: 'Fecha Contratación', type: 'date', required: true, show: true }
    ]
  },

  ventas: {
    label: 'Ventas',
    fields: [
      { name: 'id_venta', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'id_cliente', label: 'Cliente', type: 'select', source: 'clientes', sourceLabel: 'nombre_completo', required: true, show: true },
      { name: 'id_vendedor', label: 'Vendedor', type: 'select', source: 'vendedores', sourceLabel: 'nombre_completo', required: true, show: false },
      { name: 'id_sucursal', label: 'Sucursal', type: 'select', source: 'sucursales', sourceLabel: 'nombre', required: true, show: true },
      { name: 'fecha', label: 'Fecha', type: 'datetime', required: true, show: true },
      { name: 'total', label: 'Total', type: 'number', step: '0.01', required: true, show: true },
      { name: 'metodo_pago', label: 'Método de Pago', type: 'select', options: ['Tarjeta Crédito', 'Tarjeta Débito', 'Efectivo', 'Transferencia', 'Nequi', 'Daviplata'], required: true, show: true },
      { name: 'estado', label: 'Estado', type: 'select', options: ['Completada', 'Pendiente', 'Cancelada', 'En proceso'], required: true, show: true },
      { name: 'canal', label: 'Canal', type: 'select', options: ['Tienda física', 'Tienda web', 'Marketplace', 'WhatsApp'], required: true, show: false }
    ]
  },

  detalle_ventas: {
    label: 'Detalle de Ventas',
    fields: [
      { name: 'id_detalle', label: 'ID', type: 'number', primary: true, auto: true, show: true },
      { name: 'id_venta', label: 'Venta', type: 'select', source: 'ventas', sourceLabel: 'id_venta', required: true, show: true },
      { name: 'id_producto', label: 'Producto', type: 'select', source: 'productos', sourceLabel: 'nombre', required: true, show: true },
      { name: 'cantidad', label: 'Cantidad', type: 'number', required: true, show: true },
      { name: 'precio_unitario', label: 'Precio Unit.', type: 'number', step: '0.01', required: true, show: true },
      { name: 'subtotal', label: 'Subtotal', type: 'number', step: '0.01', show: true, computed: true }
    ]
  }
};

/* ============================================================
 * 2. MÓDULO DE BASE DE DATOS (localStorage)
 *    Usa SEED_DATA definido en data.js
 * ============================================================ */
const DB = {
  PREFIX: 'techstore_',

  load(table) {
    const raw = localStorage.getItem(this.PREFIX + table);
    if (raw) return JSON.parse(raw);
    // Si no existe, inicializar desde SEED_DATA
    if (typeof SEED_DATA !== 'undefined' && SEED_DATA[table]) {
      const clone = JSON.parse(JSON.stringify(SEED_DATA[table]));
      this.save(table, clone);
      return clone;
    }
    return [];
  },

  save(table, records) {
    localStorage.setItem(this.PREFIX + table, JSON.stringify(records));
  },

  insert(table, record) {
    const records = this.load(table);
    const config = TABLES[table];
    const pk = config.fields.find(f => f.primary);
    if (pk && pk.auto) {
      record[pk.name] = records.length
        ? Math.max(...records.map(r => Number(r[pk.name]) || 0)) + 1
        : 1;
    }
    records.push(record);
    this.save(table, records);
    return record;
  },

  update(table, id, data) {
    const records = this.load(table);
    const config = TABLES[table];
    const pk = config.fields.find(f => f.primary);
    const idx = records.findIndex(r => String(r[pk.name]) === String(id));
    if (idx >= 0) {
      records[idx] = { ...records[idx], ...data };
      this.save(table, records);
      return records[idx];
    }
    return null;
  },

  delete(table, id) {
    const config = TABLES[table];
    const pk = config.fields.find(f => f.primary);
    let records = this.load(table);
    records = records.filter(r => String(r[pk.name]) !== String(id));
    this.save(table, records);
  },

  reset() {
    Object.keys(TABLES).forEach(table => {
      if (typeof SEED_DATA !== 'undefined' && SEED_DATA[table]) {
        this.save(table, JSON.parse(JSON.stringify(SEED_DATA[table])));
      } else {
        this.save(table, []);
      }
    });
  }
};

/* ============================================================
 * 3. ESTADO DE LA APLICACIÓN
 * ============================================================ */
let currentTable = 'sucursales';
let editingId = null;

/* ============================================================
 * 4. HELPERS
 * ============================================================ */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

// Convierte "YYYY-MM-DD HH:MM:SS" -> "YYYY-MM-DDTHH:MM" para input datetime-local
function toDatetimeLocal(v) {
  if (!v) return '';
  return String(v).replace(' ', 'T').substring(0, 16);
}

// Devuelve el valor a mostrar en una celda (resuelve FKs y formatos)
function getDisplayValue(value, field) {
  if (field.type === 'select' && field.source) {
    const sourceRecords = DB.load(field.source);
    const sourceConfig = TABLES[field.source];
    const sourcePk = sourceConfig.fields.find(f => f.primary);
    const match = sourceRecords.find(r => String(r[sourcePk.name]) === String(value));
    return match ? match[field.sourceLabel] : value;
  }
  if (field.type === 'number' && field.step === '0.01' && value !== '' && value !== null && value !== undefined) {
    return Number(value).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return (value === null || value === undefined) ? '' : value;
}

/* ============================================================
 * 5. RENDERIZADO DE PESTAÑAS
 * ============================================================ */
function renderTabs() {
  const tabs = $('#tabs');
  tabs.innerHTML = '';

  Object.entries(TABLES).forEach(([key, config]) => {
    const btn = document.createElement('button');
    btn.textContent = config.label;
    btn.dataset.table = key;
    if (key === currentTable) btn.classList.add('active');
    btn.addEventListener('click', () => {
      currentTable = key;
      renderTabs();
      renderTable();
    });
    tabs.appendChild(btn);
  });

  // Pestaña de consultas
  const queryBtn = document.createElement('button');
  queryBtn.textContent = 'Consultas';
  queryBtn.dataset.section = 'queries';
  queryBtn.addEventListener('click', showQueries);
  tabs.appendChild(queryBtn);
}

/* ============================================================
 * 6. RENDERIZADO DE LA TABLA PRINCIPAL
 *    Paginación simple para tablas grandes (ventas, detalle)
 * ============================================================ */
let currentPage = 1;
const PAGE_SIZE = 25;

function renderTable() {
  const config = TABLES[currentTable];
  $('#table-title').textContent = config.label;

  $('#crud-section').classList.remove('hidden');
  $('#queries-section').classList.add('hidden');

  // Marcar pestaña activa
  $$('#tabs button').forEach(b => b.classList.remove('active'));
  const activeTab = $(`#tabs button[data-table="${currentTable}"]`);
  if (activeTab) activeTab.classList.add('active');

  const visibleFields = config.fields.filter(f => f.show !== false);
  const allRecords = DB.load(currentTable);
  const totalPages = Math.max(1, Math.ceil(allRecords.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * PAGE_SIZE;
  const records = allRecords.slice(start, start + PAGE_SIZE);

  // Encabezados
  $('#data-table thead').innerHTML =
    '<tr>' + visibleFields.map(f => `<th>${escapeHtml(f.label)}</th>`).join('') +
    '<th>Acciones</th></tr>';

  // Info de paginación
  const info = `${allRecords.length} registro(s) — página ${currentPage} de ${totalPages}`;
  $('#table-info').textContent = info;

  // Cuerpo
  const tbody = $('#data-table tbody');
  if (allRecords.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${visibleFields.length + 1}" class="empty">No hay registros. Usa "+ Nuevo registro" para agregar.</td></tr>`;
  } else {
    const pk = config.fields.find(f => f.primary);
    tbody.innerHTML = records.map(record => {
      const cells = visibleFields.map(f =>
        `<td>${escapeHtml(getDisplayValue(record[f.name], f))}</td>`
      ).join('');
      return `<tr>${cells}<td class="actions">
        <button class="btn-edit" data-id="${record[pk.name]}">Editar</button>
        <button class="btn-delete" data-id="${record[pk.name]}">Eliminar</button>
      </td></tr>`;
    }).join('');

    tbody.querySelectorAll('.btn-edit').forEach(btn =>
      btn.addEventListener('click', () => openForm(btn.dataset.id))
    );
    tbody.querySelectorAll('.btn-delete').forEach(btn =>
      btn.addEventListener('click', () => deleteRecord(btn.dataset.id))
    );
  }

  // Botones de paginación
  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const pg = $('#pagination');
  pg.innerHTML = '';
  if (totalPages <= 1) return;

  const mk = (label, page, disabled, active) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.className = 'page-btn' + (active ? ' active' : '');
    b.disabled = disabled;
    b.addEventListener('click', () => { currentPage = page; renderTable(); });
    return b;
  };

  pg.appendChild(mk('«', 1, currentPage === 1, false));
  pg.appendChild(mk('‹', currentPage - 1, currentPage === 1, false));

  // Mostrar hasta 7 páginas alrededor de la actual
  const startP = Math.max(1, currentPage - 3);
  const endP = Math.min(totalPages, currentPage + 3);
  for (let i = startP; i <= endP; i++) {
    pg.appendChild(mk(String(i), i, false, i === currentPage));
  }

  pg.appendChild(mk('›', currentPage + 1, currentPage === totalPages, false));
  pg.appendChild(mk('»', totalPages, currentPage === totalPages, false));
}

/* ============================================================
 * 7. FORMULARIO (MODAL) - CREAR / EDITAR
 * ============================================================ */
function openForm(id = null) {
  editingId = id;
  const config = TABLES[currentTable];
  const form = $('#record-form');

  $('#modal-title').textContent = id ? `Editar ${config.label}` : `Nuevo ${config.label}`;
  form.innerHTML = '';

  config.fields.forEach(field => {
    // No mostrar PK autogenerada ni campos calculados en el form
    if (field.primary && field.auto) return;
    if (field.computed) return;

    const row = document.createElement('div');
    row.className = 'form-row';

    const label = document.createElement('label');
    label.textContent = field.label + (field.required ? ' *' : '');
    label.htmlFor = 'field-' + field.name;
    row.appendChild(label);

    let input;
    if (field.type === 'textarea') {
      input = document.createElement('textarea');
    } else if (field.type === 'select') {
      input = document.createElement('select');
      const empty = document.createElement('option');
      empty.value = '';
      empty.textContent = '-- Seleccionar --';
      input.appendChild(empty);

      if (field.source) {
        const sourceRecords = DB.load(field.source);
        const sourceConfig = TABLES[field.source];
        const sourcePk = sourceConfig.fields.find(f => f.primary);
        sourceRecords.forEach(r => {
          const opt = document.createElement('option');
          opt.value = r[sourcePk.name];
          opt.textContent = r[field.sourceLabel];
          input.appendChild(opt);
        });
      } else if (field.options) {
        field.options.forEach(o => {
          const opt = document.createElement('option');
          opt.value = o;
          opt.textContent = o;
          input.appendChild(opt);
        });
      }
    } else if (field.type === 'datetime') {
      input = document.createElement('input');
      input.type = 'datetime-local';
    } else {
      input = document.createElement('input');
      input.type = field.type || 'text';
      if (field.step) input.step = field.step;
    }

    input.id = 'field-' + field.name;
    if (field.required) input.required = true;

    // Precargar valores si es edición
    if (id) {
      const records = DB.load(currentTable);
      const pk = config.fields.find(f => f.primary);
      const record = records.find(r => String(r[pk.name]) === String(id));
      if (record) {
        if (field.type === 'datetime') {
          input.value = toDatetimeLocal(record[field.name]);
        } else {
          input.value = record[field.name] ?? '';
        }
      }
    }

    row.appendChild(input);
    form.appendChild(row);
  });

  // Botones del formulario
  const actions = document.createElement('div');
  actions.className = 'form-actions';
  actions.innerHTML = `
    <button type="button" id="form-cancel">Cancelar</button>
    <button type="submit">Guardar</button>
  `;
  form.appendChild(actions);

  $('#form-cancel').addEventListener('click', closeModal);
  form.onsubmit = saveRecord;

  $('#modal').classList.remove('hidden');
}

function closeModal() {
  $('#modal').classList.add('hidden');
  editingId = null;
}

function saveRecord(e) {
  e.preventDefault();
  const config = TABLES[currentTable];
  const form = e.target;
  const data = {};

  config.fields.forEach(field => {
    if (field.primary && field.auto) return;
    if (field.computed) return;
    const input = form.querySelector('#field-' + field.name);
    if (!input) return;

    let value = input.value;
    if (field.type === 'number') {
      value = value === '' ? null : Number(value);
    } else if (field.type === 'datetime') {
      // Convertir "YYYY-MM-DDTHH:MM" -> "YYYY-MM-DD HH:MM:SS"
      if (value) value = value.replace('T', ' ') + ':00';
    }
    data[field.name] = value;
  });

  // Subtotal automático en detalle_ventas (cantidad * precio_unitario)
  if (currentTable === 'detalle_ventas') {
    const cant = Number(data.cantidad);
    const prec = Number(data.precio_unitario);
    if (!isNaN(cant) && !isNaN(prec)) {
      data.subtotal = +(cant * prec).toFixed(2);
    }
  }

  if (editingId) {
    DB.update(currentTable, editingId, data);
  } else {
    DB.insert(currentTable, data);
  }

  closeModal();
  renderTable();
}

function deleteRecord(id) {
  const config = TABLES[currentTable];
  const pk = config.fields.find(f => f.primary);
  const records = DB.load(currentTable);
  const record = records.find(r => String(r[pk.name]) === String(id));
  if (!record) return;

  const display = record.nombre || record.nombre_completo || record[pk.name];
  if (!confirm(`¿Eliminar el registro "${display}"?`)) return;

  DB.delete(currentTable, id);
  renderTable();
}

/* ============================================================
 * 8. SECCIÓN DE CONSULTAS DINÁMICAS
 * ============================================================ */
function showQueries() {
  $('#crud-section').classList.add('hidden');
  $('#queries-section').classList.remove('hidden');

  $$('#tabs button').forEach(b => b.classList.remove('active'));
  const qTab = $('#tabs button[data-section="queries"]');
  if (qTab) qTab.classList.add('active');

  // Poblar select de tablas
  const sel = $('#query-table');
  sel.innerHTML = '<option value="">-- Seleccionar tabla --</option>';
  Object.entries(TABLES).forEach(([key, config]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = config.label;
    sel.appendChild(opt);
  });

  $('#query-field').innerHTML = '<option value="">-- Seleccionar campo --</option>';
  $('#query-value').value = '';
  $('#query-table thead').innerHTML = '';
  $('#query-table tbody').innerHTML = '';
  $('#query-result-info').textContent = 'Ejecuta una consulta para ver resultados.';
}

function updateQueryFields() {
  const table = $('#query-table').value;
  const fieldSelect = $('#query-field');
  fieldSelect.innerHTML = '<option value="">-- Seleccionar campo --</option>';
  if (!table) return;

  TABLES[table].fields.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.name;
    opt.textContent = f.label;
    fieldSelect.appendChild(opt);
  });
}

function executeDynamicQuery() {
  const table = $('#query-table').value;
  const field = $('#query-field').value;
  const operator = $('#query-operator').value;
  const value = $('#query-value').value;

  if (!table || !field) {
    alert('Selecciona una tabla y un campo.');
    return;
  }

  const fieldConfig = TABLES[table].fields.find(f => f.name === field);
  let records = DB.load(table);

  if (value !== '') {
    records = records.filter(r => {
      const rv = r[field];
      if (operator === 'contains') {
        return String(rv || '').toLowerCase().includes(String(value).toLowerCase());
      }
      const numRv = Number(rv);
      const numVal = Number(value);
      const bothNumeric = !isNaN(numRv) && !isNaN(numVal) && rv !== '' && rv !== null;
      switch (operator) {
        case '=':  return bothNumeric ? numRv === numVal : String(rv) === String(value);
        case '!=': return bothNumeric ? numRv !== numVal : String(rv) !== String(value);
        case '>':  return bothNumeric && numRv > numVal;
        case '<':  return bothNumeric && numRv < numVal;
        case '>=': return bothNumeric && numRv >= numVal;
        case '<=': return bothNumeric && numRv <= numVal;
      }
      return true;
    });
  }

  const visibleFields = TABLES[table].fields.filter(f => f.show !== false);
  const title = `${TABLES[table].label} — ${fieldConfig.label} ${operator} "${value}"`;
  renderQueryResultsFromConfig(records, table, title, visibleFields);
}

/* ============================================================
 * 9. CONSULTAS PREDEFINIDAS (basadas en el esquema real)
 * ============================================================ */
function fmt(n) {
  return Number(n).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function runPredefinedQuery(name) {
  let results = [];
  let columns = [];
  let title = '';

  switch (name) {
    case 'low-stock':
      results = DB.load('productos').filter(p => p.stock > 0 && p.stock < 10);
      columns = [
        { key: 'id_producto', label: 'ID' },
        { key: 'nombre', label: 'Nombre' },
        { key: 'marca', label: 'Marca' },
        { key: 'precio', label: 'Precio' },
        { key: 'stock', label: 'Stock' }
      ];
      title = 'Productos con stock bajo (1-9 unidades)';
      break;

    case 'out-of-stock':
      results = DB.load('productos').filter(p => Number(p.stock) === 0);
      columns = [
        { key: 'id_producto', label: 'ID' },
        { key: 'nombre', label: 'Nombre' },
        { key: 'marca', label: 'Marca' },
        { key: 'precio', label: 'Precio' },
        { key: 'stock', label: 'Stock' }
      ];
      title = 'Productos agotados (stock = 0)';
      break;

    case 'products-by-category': {
      const productos = DB.load('productos');
      results = DB.load('categorias').map(cat => {
        const prods = productos.filter(p => p.id_categoria === cat.id_categoria);
        return {
          categoria: cat.nombre,
          cantidad_productos: prods.length,
          valor_inventario: fmt(prods.reduce((s, p) => s + (p.precio * p.stock), 0))
        };
      });
      columns = [
        { key: 'categoria', label: 'Categoría' },
        { key: 'cantidad_productos', label: 'Cantidad de productos' },
        { key: 'valor_inventario', label: 'Valor inventario ($)' }
      ];
      title = 'Productos por categoría';
      break;
    }

    case 'sales-by-status': {
      const ventas = DB.load('ventas');
      const counts = {};
      ventas.forEach(v => { counts[v.estado] = (counts[v.estado] || 0) + 1; });
      results = Object.entries(counts).map(([estado, cantidad]) => ({ estado, cantidad }));
      columns = [
        { key: 'estado', label: 'Estado' },
        { key: 'cantidad', label: 'Cantidad de ventas' }
      ];
      title = 'Ventas por estado';
      break;
    }

    case 'top-products': {
      const detalle = DB.load('detalle_ventas');
      const ventas = DB.load('ventas');
      // Solo ventas no canceladas
      const ventasValidas = new Set(ventas.filter(v => v.estado !== 'Cancelada').map(v => v.id_venta));
      const ventasFiltradas = detalle.filter(d => ventasValidas.has(d.id_venta));

      const ventasPorProd = {};
      ventasFiltradas.forEach(d => {
        ventasPorProd[d.id_producto] = (ventasPorProd[d.id_producto] || 0) + d.cantidad;
      });
      const productos = DB.load('productos');
      results = Object.entries(ventasPorProd)
        .map(([pid, cantidad]) => {
          const prod = productos.find(p => p.id_producto == pid);
          return {
            producto: prod ? prod.nombre : 'ID ' + pid,
            marca: prod ? prod.marca : '',
            cantidad_vendida: cantidad
          };
        })
        .sort((a, b) => b.cantidad_vendida - a.cantidad_vendida)
        .slice(0, 10);
      columns = [
        { key: 'producto', label: 'Producto' },
        { key: 'marca', label: 'Marca' },
        { key: 'cantidad_vendida', label: 'Unidades vendidas' }
      ];
      title = 'Top 10 productos más vendidos';
      break;
    }

    case 'total-by-product': {
      const detalle = DB.load('detalle_ventas');
      const ventas = DB.load('ventas');
      const ventasValidas = new Set(ventas.filter(v => v.estado !== 'Cancelada').map(v => v.id_venta));
      const ventasFiltradas = detalle.filter(d => ventasValidas.has(d.id_venta));

      const porProd = {};
      ventasFiltradas.forEach(d => {
        if (!porProd[d.id_producto]) porProd[d.id_producto] = { cantidad: 0, total: 0 };
        porProd[d.id_producto].cantidad += d.cantidad;
        porProd[d.id_producto].total += Number(d.subtotal) || 0;
      });
      const productos = DB.load('productos');
      results = Object.entries(porProd).map(([pid, v]) => {
        const prod = productos.find(p => p.id_producto == pid);
        return {
          producto: prod ? prod.nombre : 'ID ' + pid,
          cantidad_vendida: v.cantidad,
          total_vendido: fmt(v.total)
        };
      }).sort((a, b) => b.cantidad_vendida - a.cantidad_vendida);
      columns = [
        { key: 'producto', label: 'Producto' },
        { key: 'cantidad_vendida', label: 'Unidades vendidas' },
        { key: 'total_vendido', label: 'Total vendido ($)' }
      ];
      title = 'Total vendido por producto';
      break;
    }

    case 'sales-by-client': {
      const ventas = DB.load('ventas');
      results = DB.load('clientes').map(c => {
        const cv = ventas.filter(v => v.id_cliente === c.id_cliente);
        return {
          cliente: c.nombre_completo,
          ciudad: c.ciudad,
          cantidad_ventas: cv.length,
          total_compras: fmt(cv.filter(v => v.estado !== 'Cancelada').reduce((s, v) => s + Number(v.total), 0))
        };
      }).sort((a, b) => b.cantidad_ventas - a.cantidad_ventas);
      columns = [
        { key: 'cliente', label: 'Cliente' },
        { key: 'ciudad', label: 'Ciudad' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total_compras', label: 'Total compras ($)' }
      ];
      title = 'Ventas por cliente';
      break;
    }

    case 'sales-by-seller': {
      const ventas = DB.load('ventas');
      results = DB.load('vendedores').map(vd => {
        const vv = ventas.filter(v => v.id_vendedor === vd.id_vendedor && v.estado !== 'Cancelada');
        return {
          vendedor: vd.nombre_completo,
          sucursal: vd.sucursal,
          cantidad_ventas: vv.length,
          total_vendido: fmt(vv.reduce((s, v) => s + Number(v.total), 0))
        };
      }).sort((a, b) => b.total_vendido.localeCompare(a.total_vendido));
      columns = [
        { key: 'vendedor', label: 'Vendedor' },
        { key: 'sucursal', label: 'Sucursal' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total_vendido', label: 'Total vendido ($)' }
      ];
      title = 'Ventas por vendedor';
      break;
    }

    case 'sales-by-branch': {
      const ventas = DB.load('ventas');
      results = DB.load('sucursales').map(s => {
        const vv = ventas.filter(v => v.id_sucursal === s.id_sucursal && v.estado !== 'Cancelada');
        return {
          sucursal: s.nombre,
          ciudad: s.ciudad,
          cantidad_ventas: vv.length,
          total_vendido: fmt(vv.reduce((sum, v) => sum + Number(v.total), 0))
        };
      });
      columns = [
        { key: 'sucursal', label: 'Sucursal' },
        { key: 'ciudad', label: 'Ciudad' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total_vendido', label: 'Total vendido ($)' }
      ];
      title = 'Ventas por sucursal';
      break;
    }

    case 'inventory-value': {
      const productos = DB.load('productos');
      const totalUnidades = productos.reduce((s, p) => s + p.stock, 0);
      const totalValor = productos.reduce((s, p) => s + (p.precio * p.stock), 0);
      results = [{
        total_productos: productos.length,
        total_unidades: totalUnidades,
        valor_total_inventario: fmt(totalValor)
      }];
      columns = [
        { key: 'total_productos', label: 'Total productos' },
        { key: 'total_unidades', label: 'Total unidades' },
        { key: 'valor_total_inventario', label: 'Valor total inventario ($)' }
      ];
      title = 'Resumen del inventario';
      break;
    }

    case 'sales-by-payment': {
      const ventas = DB.load('ventas').filter(v => v.estado !== 'Cancelada');
      const porMetodo = {};
      ventas.forEach(v => {
        if (!porMetodo[v.metodo_pago]) porMetodo[v.metodo_pago] = { cantidad: 0, total: 0 };
        porMetodo[v.metodo_pago].cantidad++;
        porMetodo[v.metodo_pago].total += Number(v.total) || 0;
      });
      results = Object.entries(porMetodo).map(([metodo, d]) => ({
        metodo_pago: metodo,
        cantidad_ventas: d.cantidad,
        total: fmt(d.total)
      }));
      columns = [
        { key: 'metodo_pago', label: 'Método de pago' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total', label: 'Total ($)' }
      ];
      title = 'Ventas por método de pago';
      break;
    }

    case 'sales-by-channel': {
      const ventas = DB.load('ventas').filter(v => v.estado !== 'Cancelada');
      const porCanal = {};
      ventas.forEach(v => {
        if (!porCanal[v.canal]) porCanal[v.canal] = { cantidad: 0, total: 0 };
        porCanal[v.canal].cantidad++;
        porCanal[v.canal].total += Number(v.total) || 0;
      });
      results = Object.entries(porCanal).map(([canal, d]) => ({
        canal: canal,
        cantidad_ventas: d.cantidad,
        total: fmt(d.total)
      }));
      columns = [
        { key: 'canal', label: 'Canal' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total', label: 'Total ($)' }
      ];
      title = 'Ventas por canal';
      break;
    }

    case 'top-clients': {
      const ventas = DB.load('ventas').filter(v => v.estado !== 'Cancelada');
      const clientes = DB.load('clientes');
      const porCliente = {};
      ventas.forEach(v => {
        if (!porCliente[v.id_cliente]) porCliente[v.id_cliente] = { cantidad: 0, total: 0 };
        porCliente[v.id_cliente].cantidad++;
        porCliente[v.id_cliente].total += Number(v.total) || 0;
      });
      results = Object.entries(porCliente).map(([cid, d]) => {
        const c = clientes.find(x => x.id_cliente == cid);
        return {
          cliente: c ? c.nombre_completo : 'ID ' + cid,
          ciudad: c ? c.ciudad : '',
          cantidad_ventas: d.cantidad,
          total_compras: fmt(d.total)
        };
      }).sort((a, b) => b.cantidad_ventas - a.cantidad_ventas).slice(0, 10);
      columns = [
        { key: 'cliente', label: 'Cliente' },
        { key: 'ciudad', label: 'Ciudad' },
        { key: 'cantidad_ventas', label: 'N° ventas' },
        { key: 'total_compras', label: 'Total compras ($)' }
      ];
      title = 'Top 10 clientes por número de compras';
      break;
    }
  }

  renderCustomQueryResults(results, columns, title);
}

/* ============================================================
 * 10. RENDERIZADO DE RESULTADOS DE CONSULTAS
 * ============================================================ */
function renderQueryResultsFromConfig(records, table, title, visibleFields) {
  // Limitar a los primeros 200 para no congelar el navegador
  const shown = records.slice(0, 200);
  const more = records.length - shown.length;
  const infoText = `${title} — ${records.length} registro(s)` +
    (more > 0 ? ` (mostrando primeros ${shown.length})` : '');
  $('#query-result-info').textContent = infoText;

  $('#query-table thead').innerHTML =
    '<tr>' + visibleFields.map(f => `<th>${escapeHtml(f.label)}</th>`).join('') + '</tr>';

  const tbody = $('#query-table tbody');
  if (shown.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${visibleFields.length}" class="empty">Sin resultados.</td></tr>`;
    return;
  }
  tbody.innerHTML = shown.map(r =>
    '<tr>' + visibleFields.map(f => `<td>${escapeHtml(getDisplayValue(r[f.name], f))}</td>`).join('') + '</tr>'
  ).join('');
}

function renderCustomQueryResults(records, columns, title) {
  const shown = records.slice(0, 200);
  const more = records.length - shown.length;
  const infoText = `${title} — ${records.length} registro(s)` +
    (more > 0 ? ` (mostrando primeros ${shown.length})` : '');
  $('#query-result-info').textContent = infoText;

  $('#query-table thead').innerHTML =
    '<tr>' + columns.map(c => `<th>${escapeHtml(c.label)}</th>`).join('') + '</tr>';

  const tbody = $('#query-table tbody');
  if (shown.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${columns.length}" class="empty">Sin resultados.</td></tr>`;
    return;
  }
  tbody.innerHTML = shown.map(r =>
    '<tr>' + columns.map(c => `<td>${escapeHtml(r[c.key])}</td>`).join('') + '</tr>'
  ).join('');
}

/* ============================================================
 * 11. INICIALIZACIÓN
 * ============================================================ */
function init() {
  // Inicializar DB con SEED_DATA la primera vez
  if (!localStorage.getItem('techstore_initialized')) {
    DB.reset();
    localStorage.setItem('techstore_initialized', '1');
  }

  renderTabs();
  renderTable();

  // Eventos globales
  $('#btn-new').addEventListener('click', () => { currentPage = 1; openForm(); });
  $('#modal-close').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => {
    if (e.target === $('#modal')) closeModal();
  });
  $('#query-table').addEventListener('change', updateQueryFields);
  $('#btn-query').addEventListener('click', executeDynamicQuery);
  $$('.query-btn').forEach(btn =>
    btn.addEventListener('click', () => runPredefinedQuery(btn.dataset.query))
  );
  $('#btn-reset').addEventListener('click', () => {
    if (confirm('¿Restablecer todos los datos a los valores del Excel original? Se perderán los cambios.')) {
      DB.reset();
      currentPage = 1;
      renderTable();
      alert('Datos restablecidos correctamente.');
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
