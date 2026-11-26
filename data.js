// Datos de la base de datos TechStore (generados desde techstore_base_datos.xlsx)
// No editar manualmente - regenerar con scripts/gen_data.py
const SEED_DATA = {
 "sucursales": [
  {
   "id_sucursal": 1,
   "nombre": "TechStore Centro",
   "direccion": "Calle 72 # 10-45",
   "ciudad": "Bogotá",
   "departamento": "Bogotá D.C.",
   "codigo_postal": 110111,
   "telefono": "+57 601 5551234"
  },
  {
   "id_sucursal": 2,
   "nombre": "TechStore Norte",
   "direccion": "Av. Cr. 9 # 115-30",
   "ciudad": "Medellín",
   "departamento": "Antioquia",
   "codigo_postal": 50022,
   "telefono": "+57 604 5556789"
  },
  {
   "id_sucursal": 3,
   "nombre": "TechStore Sur",
   "direccion": "Calle 3 Sur # 45-12",
   "ciudad": "Cali",
   "departamento": "Valle del Cauca",
   "codigo_postal": 760032,
   "telefono": "+57 602 5552468"
  }
 ],
 "categorias": [
  {
   "id_categoria": 1,
   "nombre": "Computadores Portátiles",
   "descripcion": "Laptops y notebooks para hogar y oficina"
  },
  {
   "id_categoria": 2,
   "nombre": "Computadores de Escritorio",
   "descripcion": "Torres y todo en uno"
  },
  {
   "id_categoria": 3,
   "nombre": "Monitores",
   "descripcion": "Pantallas y monitores LED / IPS / Gaming"
  },
  {
   "id_categoria": 4,
   "nombre": "Teclados",
   "descripcion": "Teclados mecánicos, membrana y ergonómicos"
  },
  {
   "id_categoria": 5,
   "nombre": "Mouse",
   "descripcion": "Mouse ópticos, láser y gaming"
  },
  {
   "id_categoria": 6,
   "nombre": "Impresoras",
   "descripcion": "Impresoras láser, inyección y multifuncionales"
  },
  {
   "id_categoria": 7,
   "nombre": "Almacenamiento",
   "descripcion": "Discos duros, SSD, USB y memorias"
  },
  {
   "id_categoria": 8,
   "nombre": "Componentes",
   "descripcion": "RAM, tarjetas madre, fuentes, procesadores"
  },
  {
   "id_categoria": 9,
   "nombre": "Accesorios",
   "descripcion": "Webcam, auriculares, mousepads, hubs USB"
  },
  {
   "id_categoria": 10,
   "nombre": "Redes y Conectividad",
   "descripcion": "Routers, switches, cables y adaptadores"
  }
 ],
 "productos": [
  {
   "id_producto": 1,
   "id_categoria": 1,
   "nombre": "Portátil Lenovo IdeaPad 3",
   "marca": "Lenovo",
   "modelo": "81WQ0035CK",
   "precio": 2199900.0,
   "stock": 15,
   "descripcion": "Intel Core i5-1135G7, 8GB RAM, 256GB SSD, 15.6''"
  },
  {
   "id_producto": 2,
   "id_categoria": 1,
   "nombre": "Portátil HP Pavilion 15",
   "marca": "HP",
   "modelo": "15-eh1035la",
   "precio": 2799900.0,
   "stock": 12,
   "descripcion": "Ryzen 5 5500U, 8GB RAM, 512GB SSD, 15.6''"
  },
  {
   "id_producto": 3,
   "id_categoria": 1,
   "nombre": "Portátil ASUS Vivobook 16",
   "marca": "ASUS",
   "modelo": "X1605",
   "precio": 3099900.0,
   "stock": 9,
   "descripcion": "Intel Core i5-1235U, 16GB, 512GB SSD, 16''"
  },
  {
   "id_producto": 4,
   "id_categoria": 1,
   "nombre": "Portátil Dell Inspiron 14",
   "marca": "Dell",
   "modelo": "5425-7461",
   "precio": 3499900.0,
   "stock": 7,
   "descripcion": "Ryzen 7 5825U, 16GB RAM, 512GB SSD, 14''"
  },
  {
   "id_producto": 5,
   "id_categoria": 1,
   "nombre": "MacBook Air M2",
   "marca": "Apple",
   "modelo": "MLY33LA/A",
   "precio": 7499900.0,
   "stock": 5,
   "descripcion": "Chip M2, 8GB, 256GB SSD, 13.6'' Liquid Retina"
  },
  {
   "id_producto": 6,
   "id_categoria": 1,
   "nombre": "Portátil Acer Aspire 5",
   "marca": "Acer",
   "modelo": "A515-57-53QR",
   "precio": 2499900.0,
   "stock": 11,
   "descripcion": "Intel Core i5-1235U, 8GB, 512GB SSD, 15.6''"
  },
  {
   "id_producto": 7,
   "id_categoria": 1,
   "nombre": "Portátil Gamer HP Victus 15",
   "marca": "HP",
   "modelo": "15-fa0035la",
   "precio": 3999900.0,
   "stock": 6,
   "descripcion": "Ryzen 5 5600H, RTX 3050, 8GB, 512GB SSD"
  },
  {
   "id_producto": 8,
   "id_categoria": 1,
   "nombre": "Portátil Gamer ASUS TUF F15",
   "marca": "ASUS",
   "modelo": "FX506HE-HN383W",
   "precio": 4799900.0,
   "stock": 4,
   "descripcion": "Intel i5-11400H, RTX 3050 Ti, 16GB, 512GB"
  },
  {
   "id_producto": 9,
   "id_categoria": 2,
   "nombre": "PC Escritorio HP ProDesk 400",
   "marca": "HP",
   "modelo": "4H1T2LA",
   "precio": 2599900.0,
   "stock": 8,
   "descripcion": "Intel Core i5-10500, 8GB, 1TB HDD, sin monitor"
  },
  {
   "id_producto": 10,
   "id_categoria": 2,
   "nombre": "PC Lenovo IdeaCentre 3",
   "marca": "Lenovo",
   "modelo": "90R1005LCO",
   "precio": 1999900.0,
   "stock": 10,
   "descripcion": "Ryzen 3 3250U, 8GB, 256GB SSD"
  },
  {
   "id_producto": 11,
   "id_categoria": 2,
   "nombre": "iMac 24'' M3",
   "marca": "Apple",
   "modelo": "MYT83LA/A",
   "precio": 9999900.0,
   "stock": 3,
   "descripcion": "Chip M3, 8GB, 256GB, pantalla Retina 4.5K"
  },
  {
   "id_producto": 12,
   "id_categoria": 2,
   "nombre": "PC Gamer DEXP G90",
   "marca": "DEXP",
   "modelo": "G90-AMD",
   "precio": 3299900.0,
   "stock": 5,
   "descripcion": "Ryzen 5 5600, RTX 3060, 16GB, 1TB SSD"
  },
  {
   "id_producto": 13,
   "id_categoria": 3,
   "nombre": "Monitor Samsung 24'' F390",
   "marca": "Samsung",
   "modelo": "LF24F390FALXZS",
   "precio": 549900.0,
   "stock": 25,
   "descripcion": "Curvo, Full HD, 60Hz, HDMI/VGA"
  },
  {
   "id_producto": 14,
   "id_categoria": 3,
   "nombre": "Monitor LG 27'' 27MP60G",
   "marca": "LG",
   "modelo": "27MP60G-B",
   "precio": 749900.0,
   "stock": 20,
   "descripcion": "IPS Full HD, 75Hz, 1ms, HDMI"
  },
  {
   "id_producto": 15,
   "id_categoria": 3,
   "nombre": "Monitor ASUS VP228HE 21.5''",
   "marca": "ASUS",
   "modelo": "90LM01C0-B01170",
   "precio": 419900.0,
   "stock": 18,
   "descripcion": "Full HD, 60Hz, VGA/HDMI"
  },
  {
   "id_producto": 16,
   "id_categoria": 3,
   "nombre": "Monitor Gamer AOC 27G2SP 27''",
   "marca": "AOC",
   "modelo": "27G2SP/67",
   "precio": 1299900.0,
   "stock": 10,
   "descripcion": "IPS 165Hz, 1ms, FreeSync Premium"
  },
  {
   "id_producto": 17,
   "id_categoria": 3,
   "nombre": "Monitor Dell S2721HN 27''",
   "marca": "Dell",
   "modelo": "S2721HN",
   "precio": 1099900.0,
   "stock": 14,
   "descripcion": "IPS 75Hz, 4ms, 2xHDMI"
  },
  {
   "id_producto": 18,
   "id_categoria": 4,
   "nombre": "Teclado Logitech K380",
   "marca": "Logitech",
   "modelo": "920-009294",
   "precio": 189900.0,
   "stock": 35,
   "descripcion": "Bluetooth multi-dispositivo"
  },
  {
   "id_producto": 19,
   "id_categoria": 4,
   "nombre": "Teclado mecánico Redragon Kumara",
   "marca": "Redragon",
   "modelo": "K552-2",
   "precio": 159900.0,
   "stock": 40,
   "descripcion": "Mecánico retroiluminado RGB"
  },
  {
   "id_producto": 20,
   "id_categoria": 4,
   "nombre": "Teclado Microsoft Wireless 850",
   "marca": "Microsoft",
   "modelo": "PV6-00005",
   "precio": 129900.0,
   "stock": 28,
   "descripcion": "Inalámbrico silencioso"
  },
  {
   "id_producto": 21,
   "id_categoria": 4,
   "nombre": "Teclado Gamer HyperX Alloy Origins",
   "marca": "HyperX",
   "modelo": "4P4H0A",
   "precio": 419900.0,
   "stock": 12,
   "descripcion": "Mecánico, switches red, RGB"
  },
  {
   "id_producto": 22,
   "id_categoria": 4,
   "nombre": "Teclado Logitech MX Keys",
   "marca": "Logitech",
   "modelo": "920-009295",
   "precio": 499900.0,
   "stock": 9,
   "descripcion": "Inalámbrico premium retroiluminado"
  },
  {
   "id_producto": 23,
   "id_categoria": 5,
   "nombre": "Mouse Logitech M185",
   "marca": "Logitech",
   "modelo": "910-002243",
   "precio": 49900.0,
   "stock": 60,
   "descripcion": "Inalámbrico USB"
  },
  {
   "id_producto": 24,
   "id_categoria": 5,
   "nombre": "Mouse Logitech G203 Prodigy",
   "marca": "Logitech",
   "modelo": "910-005558",
   "precio": 109900.0,
   "stock": 45,
   "descripcion": "Gamer 8000 DPI, RGB"
  },
  {
   "id_producto": 25,
   "id_categoria": 5,
   "nombre": "Mouse Razer DeathAdder V2",
   "marca": "Razer",
   "modelo": "RZ01-03210100",
   "precio": 219900.0,
   "stock": 18,
   "descripcion": "Gamer 20000 DPI, 5 botones"
  },
  {
   "id_producto": 26,
   "id_categoria": 5,
   "nombre": "Mouse Microsoft 1850",
   "marca": "Microsoft",
   "modelo": "PSG-000012",
   "precio": 39900.0,
   "stock": 50,
   "descripcion": "Alámbrico USB ambidiestro"
  },
  {
   "id_producto": 27,
   "id_categoria": 5,
   "nombre": "Mouse Gamer Redragon M711 Cobra",
   "marca": "Redragon",
   "modelo": "M711",
   "precio": 89900.0,
   "stock": 30,
   "descripcion": "10000 DPI, 7 botones, RGB"
  },
  {
   "id_producto": 28,
   "id_categoria": 6,
   "nombre": "Impresora HP DeskJet 2755",
   "marca": "HP",
   "modelo": "3XV18A",
   "precio": 329900.0,
   "stock": 14,
   "descripcion": "Multifuncional WiFi, inyección"
  },
  {
   "id_producto": 29,
   "id_categoria": 6,
   "nombre": "Impresora Canon PIXMA G3350",
   "marca": "Canon",
   "modelo": "5084C016",
   "precio": 1099900.0,
   "stock": 8,
   "descripcion": "Multifuncional MegaTank WiFi"
  },
  {
   "id_producto": 30,
   "id_categoria": 6,
   "nombre": "Impresora Epson EcoTank L3250",
   "marca": "Epson",
   "modelo": "C11CJ63401",
   "precio": 1199900.0,
   "stock": 10,
   "descripcion": "Multifuncional tanque de tinta"
  },
  {
   "id_producto": 31,
   "id_categoria": 6,
   "nombre": "Impresora Brother L2360DW",
   "marca": "Brother",
   "modelo": "HL2360DW",
   "precio": 899900.0,
   "stock": 7,
   "descripcion": "Láser monocromática WiFi"
  },
  {
   "id_producto": 32,
   "id_categoria": 7,
   "nombre": "Disco Duro Externo WD 1TB",
   "marca": "Western Digital",
   "modelo": "WDBUZG0010BBK",
   "precio": 189900.0,
   "stock": 30,
   "descripcion": "USB 3.0, 2.5''"
  },
  {
   "id_producto": 33,
   "id_categoria": 7,
   "nombre": "SSD Kingston A400 480GB",
   "marca": "Kingston",
   "modelo": "SA400S37/480G",
   "precio": 169900.0,
   "stock": 40,
   "descripcion": "SATA III 2.5''"
  },
  {
   "id_producto": 34,
   "id_categoria": 7,
   "nombre": "SSD Samsung 870 EVO 1TB",
   "marca": "Samsung",
   "modelo": "MZ-77E1T0B",
   "precio": 489900.0,
   "stock": 22,
   "descripcion": "SATA III 2.5''"
  },
  {
   "id_producto": 35,
   "id_categoria": 7,
   "nombre": "USB SanDisk Cruzer Blade 64GB",
   "marca": "SanDisk",
   "modelo": "SDCZ50-064G",
   "precio": 39900.0,
   "stock": 80,
   "descripcion": "USB 2.0"
  },
  {
   "id_producto": 36,
   "id_categoria": 7,
   "nombre": "Tarjeta MicroSD Samsung EVO 128GB",
   "marca": "Samsung",
   "modelo": "MB-ME128KA",
   "precio": 79900.0,
   "stock": 55,
   "descripcion": "Clase 10 U3"
  },
  {
   "id_producto": 37,
   "id_categoria": 8,
   "nombre": "Memoria RAM Corsair Vengeance 16GB",
   "marca": "Corsair",
   "modelo": "CMK16GX4M2B3200C16",
   "precio": 199900.0,
   "stock": 25,
   "descripcion": "DDR4 3200MHz 2x8GB"
  },
  {
   "id_producto": 38,
   "id_categoria": 8,
   "nombre": "Tarjeta Madre Gigabyte B550M",
   "marca": "Gigabyte",
   "modelo": "B550M DS3H",
   "precio": 499900.0,
   "stock": 12,
   "descripcion": "AM4, DDR4, ATX"
  },
  {
   "id_producto": 39,
   "id_categoria": 8,
   "nombre": "Procesador AMD Ryzen 5 5600",
   "marca": "AMD",
   "modelo": "100-000000927BOX",
   "precio": 749900.0,
   "stock": 15,
   "descripcion": "6 núcleos, 12 hilos, AM4"
  },
  {
   "id_producto": 40,
   "id_categoria": 8,
   "nombre": "Tarjeta Gráfica NVIDIA RTX 3060",
   "marca": "NVIDIA",
   "modelo": "RTX 3060",
   "precio": 1899900.0,
   "stock": 6,
   "descripcion": "12GB GDDR6"
  },
  {
   "id_producto": 41,
   "id_categoria": 8,
   "nombre": "Fuente EVGA 600W",
   "marca": "EVGA",
   "modelo": "100-W1-0600-K3",
   "precio": 199900.0,
   "stock": 18,
   "descripcion": "80 Plus, no modular"
  },
  {
   "id_producto": 42,
   "id_categoria": 9,
   "nombre": "Webcam Logitech C920",
   "marca": "Logitech",
   "modelo": "960-001055",
   "precio": 219900.0,
   "stock": 20,
   "descripcion": "Full HD 1080p"
  },
  {
   "id_producto": 43,
   "id_categoria": 9,
   "nombre": "Auriculares HyperX Cloud II",
   "marca": "HyperX",
   "modelo": "KHX-HSCP-RD",
   "precio": 329900.0,
   "stock": 16,
   "descripcion": "Gamer 7.1 surround"
  },
  {
   "id_producto": 44,
   "id_categoria": 9,
   "nombre": "Mousepad Redragon P028",
   "marca": "Redragon",
   "modelo": "P028",
   "precio": 39900.0,
   "stock": 50,
   "descripcion": "XL, antideslizante"
  },
  {
   "id_producto": 45,
   "id_categoria": 9,
   "nombre": "Hub USB Anker 4 puertos",
   "marca": "Anker",
   "modelo": "A7518",
   "precio": 59900.0,
   "stock": 35,
   "descripcion": "USB 3.0"
  },
  {
   "id_producto": 46,
   "id_categoria": 9,
   "nombre": "Cargador Laptop Dell 65W",
   "marca": "Dell",
   "modelo": "DA130PE1-00",
   "precio": 119900.0,
   "stock": 22,
   "descripcion": "Adaptador original"
  },
  {
   "id_producto": 47,
   "id_categoria": 10,
   "nombre": "Router TP-Link Archer C50",
   "marca": "TP-Link",
   "modelo": "Archer C50",
   "precio": 159900.0,
   "stock": 18,
   "descripcion": "AC1200 Dual Band"
  },
  {
   "id_producto": 48,
   "id_categoria": 10,
   "nombre": "Router TP-Link Archer AX1500",
   "marca": "TP-Link",
   "modelo": "Archer AX1500",
   "precio": 269900.0,
   "stock": 12,
   "descripcion": "WiFi 6 Dual Band"
  },
  {
   "id_producto": 49,
   "id_categoria": 10,
   "nombre": "Switch D-Link 5 puertos",
   "marca": "D-Link",
   "modelo": "DES-1005D",
   "precio": 49900.0,
   "stock": 30,
   "descripcion": "10/100 Mbps"
  },
  {
   "id_producto": 50,
   "id_categoria": 10,
   "nombre": "Cable de Red UTP 5m Cat6",
   "marca": "Genérico",
   "modelo": "CAT6-5M",
   "precio": 14900.0,
   "stock": 100,
   "descripcion": "RJ45"
  }
 ],
 "clientes": [
  {
   "id_cliente": 1,
   "tipo_documento": "NIT",
   "numero_documento": 1191165722,
   "nombre_completo": "Iván García",
   "email": "iván.garcía1@example.com",
   "telefono": "+57 300 5614226",
   "direccion": "Calle 63 # 29-18",
   "ciudad": "Villavicencio",
   "fecha_registro": "2025-12-21"
  },
  {
   "id_cliente": 2,
   "tipo_documento": "NIT",
   "numero_documento": 76985561,
   "nombre_completo": "Camila Herrera",
   "email": "camila.herrera2@example.com",
   "telefono": "+57 310 1533224",
   "direccion": "Calle 8 # 12-28",
   "ciudad": "Barranquilla",
   "fecha_registro": "2024-11-03"
  },
  {
   "id_cliente": 3,
   "tipo_documento": "CC",
   "numero_documento": 927557512,
   "nombre_completo": "Mónica Pérez",
   "email": "mónica.pérez3@example.com",
   "telefono": "+57 315 8038374",
   "direccion": "Calle 57 # 58-76",
   "ciudad": "Cartagena",
   "fecha_registro": "2026-03-29"
  },
  {
   "id_cliente": 4,
   "tipo_documento": "CC",
   "numero_documento": 790902343,
   "nombre_completo": "Carolina Ramírez",
   "email": "carolina.ramírez4@example.com",
   "telefono": "+57 301 4612365",
   "direccion": "Calle 196 # 44-14",
   "ciudad": "Medellín",
   "fecha_registro": "2025-03-11"
  },
  {
   "id_cliente": 5,
   "tipo_documento": "CC",
   "numero_documento": 649595552,
   "nombre_completo": "Jorge Ortiz",
   "email": "jorge.ortiz5@example.com",
   "telefono": "+57 302 1728977",
   "direccion": "Calle 187 # 59-69",
   "ciudad": "Medellín",
   "fecha_registro": "2025-03-13"
  },
  {
   "id_cliente": 6,
   "tipo_documento": "NIT",
   "numero_documento": 509407815,
   "nombre_completo": "Iván Ortiz",
   "email": "iván.ortiz6@example.com",
   "telefono": "+57 320 7067228",
   "direccion": "Calle 148 # 25-91",
   "ciudad": "Medellín",
   "fecha_registro": "2026-02-17"
  },
  {
   "id_cliente": 7,
   "tipo_documento": "CE",
   "numero_documento": 369297012,
   "nombre_completo": "Yenny Torres",
   "email": "yenny.torres7@example.com",
   "telefono": "+57 300 4905582",
   "direccion": "Calle 26 # 49-36",
   "ciudad": "Manizales",
   "fecha_registro": "2024-06-23"
  },
  {
   "id_cliente": 8,
   "tipo_documento": "NIT",
   "numero_documento": 387517440,
   "nombre_completo": "Natalia Vargas",
   "email": "natalia.vargas8@example.com",
   "telefono": "+57 301 5479144",
   "direccion": "Calle 180 # 88-83",
   "ciudad": "Medellín",
   "fecha_registro": "2024-07-20"
  },
  {
   "id_cliente": 9,
   "tipo_documento": "CC",
   "numero_documento": 716391871,
   "nombre_completo": "Óscar Mejía",
   "email": "óscar.mejía9@example.com",
   "telefono": "+57 301 3741438",
   "direccion": "Calle 119 # 49-35",
   "ciudad": "Santa Marta",
   "fecha_registro": "2024-09-11"
  },
  {
   "id_cliente": 10,
   "tipo_documento": "CC",
   "numero_documento": 695765611,
   "nombre_completo": "Yenny Castillo",
   "email": "yenny.castillo10@example.com",
   "telefono": "+57 300 4842788",
   "direccion": "Calle 9 # 41-52",
   "ciudad": "Cartagena",
   "fecha_registro": "2026-01-27"
  },
  {
   "id_cliente": 11,
   "tipo_documento": "CC",
   "numero_documento": 1177444916,
   "nombre_completo": "Mariana Navarro",
   "email": "mariana.navarro11@example.com",
   "telefono": "+57 310 7637601",
   "direccion": "Calle 165 # 59-19",
   "ciudad": "Cartagena",
   "fecha_registro": "2025-11-13"
  },
  {
   "id_cliente": 12,
   "tipo_documento": "NIT",
   "numero_documento": 1079817199,
   "nombre_completo": "Diego Mejía",
   "email": "diego.mejía12@example.com",
   "telefono": "+57 311 8187926",
   "direccion": "Calle 150 # 52-47",
   "ciudad": "Barranquilla",
   "fecha_registro": "2025-11-14"
  },
  {
   "id_cliente": 13,
   "tipo_documento": "NIT",
   "numero_documento": 156424712,
   "nombre_completo": "Camila Castillo",
   "email": "camila.castillo13@example.com",
   "telefono": "+57 300 2839607",
   "direccion": "Calle 40 # 81-21",
   "ciudad": "Santa Marta",
   "fecha_registro": "2025-01-27"
  },
  {
   "id_cliente": 14,
   "tipo_documento": "NIT",
   "numero_documento": 1173135002,
   "nombre_completo": "Fernando Castro",
   "email": "fernando.castro14@example.com",
   "telefono": "+57 311 8852574",
   "direccion": "Calle 136 # 33-71",
   "ciudad": "Bogotá",
   "fecha_registro": "2025-12-08"
  },
  {
   "id_cliente": 15,
   "tipo_documento": "CC",
   "numero_documento": 585623665,
   "nombre_completo": "Rodrigo Ramírez",
   "email": "rodrigo.ramírez15@example.com",
   "telefono": "+57 320 6707197",
   "direccion": "Calle 29 # 38-56",
   "ciudad": "Cali",
   "fecha_registro": "2024-12-26"
  },
  {
   "id_cliente": 16,
   "tipo_documento": "NIT",
   "numero_documento": 447158340,
   "nombre_completo": "Gabriel Castillo",
   "email": "gabriel.castillo16@example.com",
   "telefono": "+57 301 9517485",
   "direccion": "Calle 28 # 81-39",
   "ciudad": "Santa Marta",
   "fecha_registro": "2024-11-01"
  },
  {
   "id_cliente": 17,
   "tipo_documento": "CE",
   "numero_documento": 1069272770,
   "nombre_completo": "Valentina Vargas",
   "email": "valentina.vargas17@example.com",
   "telefono": "+57 320 3710343",
   "direccion": "Calle 139 # 100-68",
   "ciudad": "Bogotá",
   "fecha_registro": "2024-07-30"
  },
  {
   "id_cliente": 18,
   "tipo_documento": "CC",
   "numero_documento": 1063656560,
   "nombre_completo": "María García",
   "email": "maría.garcía18@example.com",
   "telefono": "+57 302 6159230",
   "direccion": "Calle 62 # 8-31",
   "ciudad": "Ibagué",
   "fecha_registro": "2026-01-14"
  },
  {
   "id_cliente": 19,
   "tipo_documento": "CE",
   "numero_documento": 1153170817,
   "nombre_completo": "Andrés Castillo",
   "email": "andrés.castillo19@example.com",
   "telefono": "+57 311 3109911",
   "direccion": "Calle 33 # 85-61",
   "ciudad": "Cúcuta",
   "fecha_registro": "2025-10-17"
  },
  {
   "id_cliente": 20,
   "tipo_documento": "CE",
   "numero_documento": 960812752,
   "nombre_completo": "Hugo Rojas",
   "email": "hugo.rojas20@example.com",
   "telefono": "+57 301 4374754",
   "direccion": "Calle 183 # 40-52",
   "ciudad": "Santa Marta",
   "fecha_registro": "2024-06-08"
  },
  {
   "id_cliente": 21,
   "tipo_documento": "NIT",
   "numero_documento": 514167625,
   "nombre_completo": "Claudia Moreno",
   "email": "claudia.moreno21@example.com",
   "telefono": "+57 300 5159166",
   "direccion": "Calle 58 # 9-44",
   "ciudad": "Bogotá",
   "fecha_registro": "2024-08-10"
  },
  {
   "id_cliente": 22,
   "tipo_documento": "CC",
   "numero_documento": 729589790,
   "nombre_completo": "Tatiana Sánchez",
   "email": "tatiana.sánchez22@example.com",
   "telefono": "+57 300 2191066",
   "direccion": "Calle 182 # 81-8",
   "ciudad": "Barranquilla",
   "fecha_registro": "2026-01-25"
  },
  {
   "id_cliente": 23,
   "tipo_documento": "NIT",
   "numero_documento": 1035053308,
   "nombre_completo": "Andrés Romero",
   "email": "andrés.romero23@example.com",
   "telefono": "+57 301 5672073",
   "direccion": "Calle 172 # 63-28",
   "ciudad": "Cúcuta",
   "fecha_registro": "2025-11-20"
  },
  {
   "id_cliente": 24,
   "tipo_documento": "CE",
   "numero_documento": 929628168,
   "nombre_completo": "Paola Beltrán",
   "email": "paola.beltrán24@example.com",
   "telefono": "+57 310 7829332",
   "direccion": "Calle 49 # 13-13",
   "ciudad": "Santa Marta",
   "fecha_registro": "2025-01-18"
  },
  {
   "id_cliente": 25,
   "tipo_documento": "CE",
   "numero_documento": 748646787,
   "nombre_completo": "Alejandro Moreno",
   "email": "alejandro.moreno25@example.com",
   "telefono": "+57 320 1908841",
   "direccion": "Calle 173 # 84-83",
   "ciudad": "Medellín",
   "fecha_registro": "2026-02-01"
  },
  {
   "id_cliente": 26,
   "tipo_documento": "CE",
   "numero_documento": 1013486218,
   "nombre_completo": "David Sánchez",
   "email": "david.sánchez26@example.com",
   "telefono": "+57 301 4191175",
   "direccion": "Calle 138 # 58-18",
   "ciudad": "Pereira",
   "fecha_registro": "2025-09-29"
  },
  {
   "id_cliente": 27,
   "tipo_documento": "CC",
   "numero_documento": 220280283,
   "nombre_completo": "Paola Quintero",
   "email": "paola.quintero27@example.com",
   "telefono": "+57 300 8434500",
   "direccion": "Calle 141 # 13-7",
   "ciudad": "Santa Marta",
   "fecha_registro": "2024-09-28"
  },
  {
   "id_cliente": 28,
   "tipo_documento": "CC",
   "numero_documento": 373555524,
   "nombre_completo": "Rodrigo Quintero",
   "email": "rodrigo.quintero28@example.com",
   "telefono": "+57 301 3790237",
   "direccion": "Calle 105 # 63-62",
   "ciudad": "Barranquilla",
   "fecha_registro": "2025-02-18"
  },
  {
   "id_cliente": 29,
   "tipo_documento": "NIT",
   "numero_documento": 1065118908,
   "nombre_completo": "Fernando Gómez",
   "email": "fernando.gómez29@example.com",
   "telefono": "+57 310 5449368",
   "direccion": "Calle 117 # 37-55",
   "ciudad": "Villavicencio",
   "fecha_registro": "2024-09-12"
  },
  {
   "id_cliente": 30,
   "tipo_documento": "NIT",
   "numero_documento": 693461213,
   "nombre_completo": "Valentina Pérez",
   "email": "valentina.pérez30@example.com",
   "telefono": "+57 302 4652414",
   "direccion": "Calle 15 # 75-95",
   "ciudad": "Cúcuta",
   "fecha_registro": "2026-02-01"
  },
  {
   "id_cliente": 31,
   "tipo_documento": "CC",
   "numero_documento": 419056075,
   "nombre_completo": "Laura Rodríguez",
   "email": "laura.rodríguez31@example.com",
   "telefono": "+57 311 8999183",
   "direccion": "Calle 129 # 68-21",
   "ciudad": "Bogotá",
   "fecha_registro": "2024-10-31"
  },
  {
   "id_cliente": 32,
   "tipo_documento": "NIT",
   "numero_documento": 105344575,
   "nombre_completo": "Andrés Ortiz",
   "email": "andrés.ortiz32@example.com",
   "telefono": "+57 300 4946066",
   "direccion": "Calle 104 # 16-73",
   "ciudad": "Barranquilla",
   "fecha_registro": "2024-08-20"
  },
  {
   "id_cliente": 33,
   "tipo_documento": "CC",
   "numero_documento": 590402824,
   "nombre_completo": "Diana Martínez",
   "email": "diana.martínez33@example.com",
   "telefono": "+57 310 9770838",
   "direccion": "Calle 81 # 34-27",
   "ciudad": "Santa Marta",
   "fecha_registro": "2025-05-18"
  },
  {
   "id_cliente": 34,
   "tipo_documento": "CE",
   "numero_documento": 234708106,
   "nombre_completo": "Adriana López",
   "email": "adriana.lópez34@example.com",
   "telefono": "+57 315 6033115",
   "direccion": "Calle 118 # 41-97",
   "ciudad": "Medellín",
   "fecha_registro": "2026-03-26"
  },
  {
   "id_cliente": 35,
   "tipo_documento": "CE",
   "numero_documento": 632005769,
   "nombre_completo": "Andrés Suárez",
   "email": "andrés.suárez35@example.com",
   "telefono": "+57 301 9487336",
   "direccion": "Calle 68 # 17-45",
   "ciudad": "Medellín",
   "fecha_registro": "2025-07-28"
  },
  {
   "id_cliente": 36,
   "tipo_documento": "NIT",
   "numero_documento": 662910965,
   "nombre_completo": "Daniel Moreno",
   "email": "daniel.moreno36@example.com",
   "telefono": "+57 320 6075395",
   "direccion": "Calle 157 # 84-68",
   "ciudad": "Bogotá",
   "fecha_registro": "2024-05-21"
  },
  {
   "id_cliente": 37,
   "tipo_documento": "CE",
   "numero_documento": 625066989,
   "nombre_completo": "Manuel García",
   "email": "manuel.garcía37@example.com",
   "telefono": "+57 301 5437001",
   "direccion": "Calle 30 # 14-96",
   "ciudad": "Cúcuta",
   "fecha_registro": "2025-10-27"
  },
  {
   "id_cliente": 38,
   "tipo_documento": "CE",
   "numero_documento": 559278776,
   "nombre_completo": "Hugo Pérez",
   "email": "hugo.pérez38@example.com",
   "telefono": "+57 315 6752576",
   "direccion": "Calle 53 # 88-82",
   "ciudad": "Cartagena",
   "fecha_registro": "2024-11-03"
  },
  {
   "id_cliente": 39,
   "tipo_documento": "NIT",
   "numero_documento": 582544654,
   "nombre_completo": "Laura Martínez",
   "email": "laura.martínez39@example.com",
   "telefono": "+57 315 8106422",
   "direccion": "Calle 71 # 6-1",
   "ciudad": "Bucaramanga",
   "fecha_registro": "2025-11-22"
  },
  {
   "id_cliente": 40,
   "tipo_documento": "NIT",
   "numero_documento": 97369839,
   "nombre_completo": "Daniel Mejía",
   "email": "daniel.mejía40@example.com",
   "telefono": "+57 310 8175395",
   "direccion": "Calle 144 # 2-15",
   "ciudad": "Medellín",
   "fecha_registro": "2025-11-03"
  },
  {
   "id_cliente": 41,
   "tipo_documento": "CC",
   "numero_documento": 788389475,
   "nombre_completo": "Natalia Herrera",
   "email": "natalia.herrera41@example.com",
   "telefono": "+57 311 3484601",
   "direccion": "Calle 111 # 17-6",
   "ciudad": "Cartagena",
   "fecha_registro": "2025-03-27"
  },
  {
   "id_cliente": 42,
   "tipo_documento": "NIT",
   "numero_documento": 351900766,
   "nombre_completo": "Mariana Ávila",
   "email": "mariana.ávila42@example.com",
   "telefono": "+57 301 2724590",
   "direccion": "Calle 91 # 100-72",
   "ciudad": "Pereira",
   "fecha_registro": "2024-07-08"
  },
  {
   "id_cliente": 43,
   "tipo_documento": "CE",
   "numero_documento": 552935089,
   "nombre_completo": "Paola Quintero",
   "email": "paola.quintero43@example.com",
   "telefono": "+57 301 3970445",
   "direccion": "Calle 106 # 4-23",
   "ciudad": "Villavicencio",
   "fecha_registro": "2025-04-29"
  },
  {
   "id_cliente": 44,
   "tipo_documento": "CE",
   "numero_documento": 770885745,
   "nombre_completo": "Liliana González",
   "email": "liliana.gonzález44@example.com",
   "telefono": "+57 320 2813543",
   "direccion": "Calle 98 # 5-61",
   "ciudad": "Barranquilla",
   "fecha_registro": "2025-09-12"
  },
  {
   "id_cliente": 45,
   "tipo_documento": "CE",
   "numero_documento": 618295509,
   "nombre_completo": "Esteban Patiño",
   "email": "esteban.patiño45@example.com",
   "telefono": "+57 320 4818418",
   "direccion": "Calle 58 # 4-85",
   "ciudad": "Barranquilla",
   "fecha_registro": "2025-02-20"
  },
  {
   "id_cliente": 46,
   "tipo_documento": "CE",
   "numero_documento": 79271704,
   "nombre_completo": "Andrés Castillo",
   "email": "andrés.castillo46@example.com",
   "telefono": "+57 302 6891254",
   "direccion": "Calle 165 # 66-52",
   "ciudad": "Santa Marta",
   "fecha_registro": "2024-10-02"
  },
  {
   "id_cliente": 47,
   "tipo_documento": "CE",
   "numero_documento": 762357410,
   "nombre_completo": "Sofía Cano",
   "email": "sofía.cano47@example.com",
   "telefono": "+57 302 3995870",
   "direccion": "Calle 149 # 34-5",
   "ciudad": "Medellín",
   "fecha_registro": "2024-08-02"
  },
  {
   "id_cliente": 48,
   "tipo_documento": "CC",
   "numero_documento": 567012422,
   "nombre_completo": "Javier Beltrán",
   "email": "javier.beltrán48@example.com",
   "telefono": "+57 302 8321474",
   "direccion": "Calle 156 # 66-15",
   "ciudad": "Pereira",
   "fecha_registro": "2024-08-22"
  },
  {
   "id_cliente": 49,
   "tipo_documento": "CC",
   "numero_documento": 802159659,
   "nombre_completo": "Juan Cárdenas",
   "email": "juan.cárdenas49@example.com",
   "telefono": "+57 310 1028374",
   "direccion": "Calle 134 # 69-88",
   "ciudad": "Villavicencio",
   "fecha_registro": "2024-05-18"
  },
  {
   "id_cliente": 50,
   "tipo_documento": "NIT",
   "numero_documento": 684183755,
   "nombre_completo": "Paula Martínez",
   "email": "paula.martínez50@example.com",
   "telefono": "+57 315 6539837",
   "direccion": "Calle 160 # 41-85",
   "ciudad": "Medellín",
   "fecha_registro": "2025-06-01"
  }
 ],
 "vendedores": [
  {
   "id_vendedor": 1,
   "nombre_completo": "Andrés Quintero",
   "email": "andrés.quintero@techstore.com",
   "telefono": "+57 310 7851696",
   "sucursal": "Sucursal 1",
   "fecha_contratacion": "2021-06-13"
  },
  {
   "id_vendedor": 2,
   "nombre_completo": "Liliana Morales",
   "email": "liliana.morales@techstore.com",
   "telefono": "+57 310 5960271",
   "sucursal": "Sucursal 2",
   "fecha_contratacion": "2021-09-05"
  },
  {
   "id_vendedor": 3,
   "nombre_completo": "Óscar Mejía",
   "email": "óscar.mejía@techstore.com",
   "telefono": "+57 300 8053918",
   "sucursal": "Sucursal 3",
   "fecha_contratacion": "2021-11-13"
  },
  {
   "id_vendedor": 4,
   "nombre_completo": "Paola Castaño",
   "email": "paola.castaño@techstore.com",
   "telefono": "+57 310 3919694",
   "sucursal": "Sucursal 1",
   "fecha_contratacion": "2021-10-19"
  },
  {
   "id_vendedor": 5,
   "nombre_completo": "Hugo Londoño",
   "email": "hugo.londoño@techstore.com",
   "telefono": "+57 301 7812810",
   "sucursal": "Sucursal 2",
   "fecha_contratacion": "2021-09-27"
  },
  {
   "id_vendedor": 6,
   "nombre_completo": "Diana Acosta",
   "email": "diana.acosta@techstore.com",
   "telefono": "+57 300 6098175",
   "sucursal": "Sucursal 3",
   "fecha_contratacion": "2021-05-07"
  },
  {
   "id_vendedor": 7,
   "nombre_completo": "Javier Salazar",
   "email": "javier.salazar@techstore.com",
   "telefono": "+57 301 6406444",
   "sucursal": "Sucursal 1",
   "fecha_contratacion": "2021-08-15"
  },
  {
   "id_vendedor": 8,
   "nombre_completo": "Marcela Ríos",
   "email": "marcela.ríos@techstore.com",
   "telefono": "+57 301 4585314",
   "sucursal": "Sucursal 2",
   "fecha_contratacion": "2021-09-16"
  }
 ],
 "ventas": [
  {
   "id_venta": 1,
   "id_cliente": 33,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-16 18:05:18",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 2,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-22 11:51:12",
   "total": 1489700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 3,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-31 11:11:51",
   "total": 1529800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 4,
   "id_cliente": 33,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-25 17:52:46",
   "total": 3999600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 5,
   "id_cliente": 16,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-24 09:45:18",
   "total": 439800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 6,
   "id_cliente": 35,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-20 14:26:21",
   "total": 3639200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 7,
   "id_cliente": 18,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-20 11:31:14",
   "total": 11679500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 8,
   "id_cliente": 30,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-25 18:27:08",
   "total": 149700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 9,
   "id_cliente": 31,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-19 12:53:05",
   "total": 14999800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 10,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-11 11:12:53",
   "total": 3654200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 11,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-22 17:43:58",
   "total": 10899100.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 12,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-31 16:27:42",
   "total": 8879400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 13,
   "id_cliente": 30,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-12 16:49:30",
   "total": 2499900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 14,
   "id_cliente": 2,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-30 18:24:21",
   "total": 1939600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 15,
   "id_cliente": 42,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-06 11:44:30",
   "total": 2729700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 16,
   "id_cliente": 30,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-21 13:22:44",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 17,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-18 19:30:17",
   "total": 2239710.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 18,
   "id_cliente": 49,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-17 19:08:40",
   "total": 11899300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 19,
   "id_cliente": 37,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-20 14:31:04",
   "total": 1299900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 20,
   "id_cliente": 15,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-06 17:50:39",
   "total": 6199400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 21,
   "id_cliente": 19,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-01 12:02:14",
   "total": 2343420.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 22,
   "id_cliente": 45,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-26 15:07:29",
   "total": 3249800.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 23,
   "id_cliente": 37,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-27 11:43:53",
   "total": 49900.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 24,
   "id_cliente": 28,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-25 12:11:37",
   "total": 11999700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 25,
   "id_cliente": 26,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-28 15:18:42",
   "total": 2775510.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 26,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-29 15:07:01",
   "total": 10019700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 27,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-17 16:45:17",
   "total": 1669700.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 28,
   "id_cliente": 33,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-18 13:59:50",
   "total": 1179600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 29,
   "id_cliente": 45,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-20 13:55:12",
   "total": 269900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 30,
   "id_cliente": 42,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-09 18:50:52",
   "total": 5099800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 31,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-18 09:30:50",
   "total": 119700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 32,
   "id_cliente": 49,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-24 18:45:56",
   "total": 739700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 33,
   "id_cliente": 20,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-29 15:10:44",
   "total": 4599700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 34,
   "id_cliente": 16,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-24 14:39:43",
   "total": 2199800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 35,
   "id_cliente": 11,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-31 12:43:34",
   "total": 389800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 36,
   "id_cliente": 37,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-04 09:15:24",
   "total": 8368600.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 37,
   "id_cliente": 17,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-29 18:12:39",
   "total": 1099900.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 38,
   "id_cliente": 27,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-04 12:20:47",
   "total": 719600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 39,
   "id_cliente": 30,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-18 13:51:07",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 40,
   "id_cliente": 36,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-23 14:54:51",
   "total": 219800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 41,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-30 14:52:40",
   "total": 7419100.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 42,
   "id_cliente": 35,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-07 09:06:15",
   "total": 660610.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 43,
   "id_cliente": 14,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-14 08:44:23",
   "total": 3969400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 44,
   "id_cliente": 5,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-05 20:36:13",
   "total": 4639500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 45,
   "id_cliente": 16,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-08 13:50:50",
   "total": 5069800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 46,
   "id_cliente": 3,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-27 16:14:39",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 47,
   "id_cliente": 7,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-03 14:27:43",
   "total": 1999900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 48,
   "id_cliente": 21,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-13 17:35:45",
   "total": 4179600.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 49,
   "id_cliente": 30,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-28 11:26:21",
   "total": 3936450.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 50,
   "id_cliente": 22,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-06 17:35:35",
   "total": 4139500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 51,
   "id_cliente": 7,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-25 15:14:54",
   "total": 1809300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 52,
   "id_cliente": 18,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-10 18:53:44",
   "total": 2199900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 53,
   "id_cliente": 48,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-19 14:04:09",
   "total": 10439500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 54,
   "id_cliente": 44,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-15 20:39:03",
   "total": 1129700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 55,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-24 16:42:19",
   "total": 1499800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 56,
   "id_cliente": 32,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-17 13:07:00",
   "total": 374810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 57,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-23 17:27:36",
   "total": 1899900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 58,
   "id_cliente": 7,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-04 09:27:54",
   "total": 2059300.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 59,
   "id_cliente": 17,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-10 11:06:09",
   "total": 29800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 60,
   "id_cliente": 44,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-25 20:37:28",
   "total": 2199800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 61,
   "id_cliente": 5,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-02 08:22:32",
   "total": 659700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 62,
   "id_cliente": 30,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-08 17:32:24",
   "total": 899900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 63,
   "id_cliente": 22,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-27 09:51:57",
   "total": 1589800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 64,
   "id_cliente": 41,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-16 18:38:03",
   "total": 479700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 65,
   "id_cliente": 38,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-05 10:21:05",
   "total": 11389300.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 66,
   "id_cliente": 43,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-26 16:05:41",
   "total": 4643900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 67,
   "id_cliente": 10,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-09 10:38:24",
   "total": 10849200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 68,
   "id_cliente": 37,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-01 11:23:43",
   "total": 20549700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 69,
   "id_cliente": 46,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-07 16:59:06",
   "total": 8197210.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 70,
   "id_cliente": 7,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-30 08:20:59",
   "total": 2509610.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 71,
   "id_cliente": 28,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-21 19:38:33",
   "total": 399800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 72,
   "id_cliente": 2,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-01 15:38:34",
   "total": 289800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 73,
   "id_cliente": 33,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-15 16:32:50",
   "total": 22289200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 74,
   "id_cliente": 41,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-26 15:44:30",
   "total": 709800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 75,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-12 16:30:16",
   "total": 5099700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 76,
   "id_cliente": 34,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-28 15:23:59",
   "total": 3339800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 77,
   "id_cliente": 11,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-26 17:45:27",
   "total": 849700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 78,
   "id_cliente": 11,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-15 20:47:43",
   "total": 7499900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 79,
   "id_cliente": 39,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-04 14:36:02",
   "total": 3289700.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 80,
   "id_cliente": 50,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-13 16:07:16",
   "total": 24720310.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 81,
   "id_cliente": 5,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-24 18:22:45",
   "total": 7079500.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 82,
   "id_cliente": 6,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-22 10:39:56",
   "total": 476320.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 83,
   "id_cliente": 23,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-27 15:43:33",
   "total": 2599900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 84,
   "id_cliente": 20,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-18 09:33:09",
   "total": 7349420.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 85,
   "id_cliente": 40,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-29 10:10:42",
   "total": 12399600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 86,
   "id_cliente": 37,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-10 18:13:49",
   "total": 479700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 87,
   "id_cliente": 29,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-22 19:03:10",
   "total": 119900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 88,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-31 14:08:48",
   "total": 3999900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 89,
   "id_cliente": 11,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-08 14:15:55",
   "total": 169900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 90,
   "id_cliente": 33,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-08 08:05:25",
   "total": 189900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 91,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-23 15:18:34",
   "total": 3249700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 92,
   "id_cliente": 44,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-21 12:52:39",
   "total": 4008110.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 93,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-07 13:10:25",
   "total": 309810.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 94,
   "id_cliente": 47,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-18 17:19:50",
   "total": 16026920.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 95,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-08 15:20:26",
   "total": 4049600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 96,
   "id_cliente": 50,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-30 16:22:43",
   "total": 1099600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 97,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-03 13:35:59",
   "total": 2154500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 98,
   "id_cliente": 45,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-18 12:59:35",
   "total": 989700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 99,
   "id_cliente": 22,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-02 08:06:26",
   "total": 20089700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 100,
   "id_cliente": 4,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-16 13:18:41",
   "total": 12920410.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 101,
   "id_cliente": 35,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-28 12:29:41",
   "total": 4799900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 102,
   "id_cliente": 1,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-16 12:45:11",
   "total": 599700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 103,
   "id_cliente": 12,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-12 14:42:06",
   "total": 1149800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 104,
   "id_cliente": 16,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-09 18:23:44",
   "total": 429300.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 105,
   "id_cliente": 39,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-03 10:29:47",
   "total": 1409700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 106,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-15 15:33:45",
   "total": 6829300.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 107,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-18 15:08:32",
   "total": 2799900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 108,
   "id_cliente": 45,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-28 08:27:22",
   "total": 27448800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 109,
   "id_cliente": 23,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-25 16:08:41",
   "total": 4869600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 110,
   "id_cliente": 18,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-06 15:22:09",
   "total": 2084410.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 111,
   "id_cliente": 16,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-23 19:55:03",
   "total": 6599500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 112,
   "id_cliente": 20,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-20 16:14:26",
   "total": 1099200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 113,
   "id_cliente": 15,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-06 16:30:15",
   "total": 359600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 114,
   "id_cliente": 42,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-07 12:13:21",
   "total": 4079610.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 115,
   "id_cliente": 14,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-22 16:13:30",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 116,
   "id_cliente": 46,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-03 11:44:38",
   "total": 1199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 117,
   "id_cliente": 32,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-09 13:32:56",
   "total": 1279700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 118,
   "id_cliente": 10,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-29 19:26:18",
   "total": 259800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 119,
   "id_cliente": 11,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-06 19:50:22",
   "total": 3719800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 120,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-16 14:08:53",
   "total": 12699500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 121,
   "id_cliente": 27,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-08 08:34:35",
   "total": 339800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 122,
   "id_cliente": 34,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-18 09:58:06",
   "total": 2539800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 123,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-30 12:43:52",
   "total": 3959820.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 124,
   "id_cliente": 7,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-23 13:36:54",
   "total": 3669600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 125,
   "id_cliente": 21,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-19 08:11:59",
   "total": 15429400.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 126,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-08 20:44:46",
   "total": 29800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 127,
   "id_cliente": 32,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-24 12:50:28",
   "total": 3357610.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 128,
   "id_cliente": 21,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-13 10:47:24",
   "total": 4189800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 129,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-14 09:22:35",
   "total": 1539700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 130,
   "id_cliente": 27,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-20 10:27:17",
   "total": 199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 131,
   "id_cliente": 22,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-27 12:00:25",
   "total": 4319600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 132,
   "id_cliente": 41,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-24 12:47:44",
   "total": 39900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 133,
   "id_cliente": 44,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-24 17:34:11",
   "total": 279700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 134,
   "id_cliente": 17,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-08 18:19:15",
   "total": 3898710.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 135,
   "id_cliente": 11,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-06 18:42:22",
   "total": 9229400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 136,
   "id_cliente": 6,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-10 12:26:58",
   "total": 749900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 137,
   "id_cliente": 29,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-28 15:46:44",
   "total": 999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 138,
   "id_cliente": 12,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-15 19:15:33",
   "total": 7109610.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 139,
   "id_cliente": 5,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-25 20:45:51",
   "total": 4799900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 140,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-16 18:20:38",
   "total": 199700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 141,
   "id_cliente": 8,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-23 09:15:19",
   "total": 419800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 142,
   "id_cliente": 19,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-17 16:10:31",
   "total": 10889300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 143,
   "id_cliente": 49,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-25 17:01:50",
   "total": 1199900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 144,
   "id_cliente": 37,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-07 16:32:07",
   "total": 3199700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 145,
   "id_cliente": 29,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-18 12:55:02",
   "total": 5169100.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 146,
   "id_cliente": 19,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-03 13:45:18",
   "total": 8219100.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 147,
   "id_cliente": 26,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-25 20:53:43",
   "total": 15199700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 148,
   "id_cliente": 21,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-28 13:29:31",
   "total": 9329100.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 149,
   "id_cliente": 3,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-30 18:48:03",
   "total": 65698400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 150,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-27 18:23:16",
   "total": 373710.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 151,
   "id_cliente": 34,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-27 10:37:14",
   "total": 26416210.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 152,
   "id_cliente": 40,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-22 16:36:00",
   "total": 179800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 153,
   "id_cliente": 8,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-26 09:08:48",
   "total": 219900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 154,
   "id_cliente": 2,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-04 12:49:44",
   "total": 3939700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 155,
   "id_cliente": 1,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-04 17:04:33",
   "total": 379400.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 156,
   "id_cliente": 17,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-08 17:04:00",
   "total": 415720.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 157,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-18 16:39:09",
   "total": 919600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 158,
   "id_cliente": 8,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-02 09:59:27",
   "total": 13599600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 159,
   "id_cliente": 48,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-09 10:23:08",
   "total": 296910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 160,
   "id_cliente": 30,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-28 18:04:31",
   "total": 14900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 161,
   "id_cliente": 1,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-02 11:47:32",
   "total": 11299500.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 162,
   "id_cliente": 47,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-18 13:15:26",
   "total": 6799800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 163,
   "id_cliente": 20,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-31 12:49:54",
   "total": 259800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 164,
   "id_cliente": 50,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-06 17:31:49",
   "total": 89900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 165,
   "id_cliente": 22,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-13 19:56:00",
   "total": 749900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 166,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-06 10:45:17",
   "total": 1568710.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 167,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-23 10:15:18",
   "total": 989910.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 168,
   "id_cliente": 38,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-24 10:49:49",
   "total": 209500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 169,
   "id_cliente": 44,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-03 09:10:51",
   "total": 5139610.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 170,
   "id_cliente": 29,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-17 08:25:54",
   "total": 6999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 171,
   "id_cliente": 41,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-04 14:23:43",
   "total": 7499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 172,
   "id_cliente": 22,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-05 09:57:54",
   "total": 199800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 173,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-18 15:56:09",
   "total": 2879700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 174,
   "id_cliente": 2,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-06 18:51:34",
   "total": 369800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 175,
   "id_cliente": 4,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-11 20:49:17",
   "total": 10089200.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 176,
   "id_cliente": 48,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-18 11:37:20",
   "total": 3179530.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 177,
   "id_cliente": 22,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-08 11:51:08",
   "total": 999800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 178,
   "id_cliente": 5,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-01 16:55:23",
   "total": 419900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 179,
   "id_cliente": 12,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-23 15:41:20",
   "total": 59900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 180,
   "id_cliente": 50,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-04 19:36:25",
   "total": 379810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 181,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-31 13:10:40",
   "total": 2199800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 182,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-16 19:26:10",
   "total": 669600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 183,
   "id_cliente": 11,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-28 10:56:24",
   "total": 5599600.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 184,
   "id_cliente": 13,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-21 09:21:13",
   "total": 143910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 185,
   "id_cliente": 32,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-12 17:35:53",
   "total": 1829710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 186,
   "id_cliente": 32,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-21 20:25:30",
   "total": 10089520.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 187,
   "id_cliente": 49,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-31 20:34:26",
   "total": 239400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 188,
   "id_cliente": 37,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-24 19:02:32",
   "total": 7593420.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 189,
   "id_cliente": 18,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-23 14:35:20",
   "total": 4889800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 190,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-29 09:36:49",
   "total": 219900.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 191,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-13 10:17:25",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 192,
   "id_cliente": 20,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-07 08:21:52",
   "total": 419900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 193,
   "id_cliente": 18,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-25 20:52:20",
   "total": 599600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 194,
   "id_cliente": 13,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-15 17:01:11",
   "total": 1639400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 195,
   "id_cliente": 23,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-02 17:35:22",
   "total": 2799900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 196,
   "id_cliente": 42,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-27 11:54:14",
   "total": 59600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 197,
   "id_cliente": 39,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-02 10:41:11",
   "total": 529700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 198,
   "id_cliente": 43,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-10 09:00:32",
   "total": 27999000.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 199,
   "id_cliente": 4,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-17 16:48:15",
   "total": 1439600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 200,
   "id_cliente": 31,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-29 18:34:40",
   "total": 8429510.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 201,
   "id_cliente": 22,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-31 12:26:50",
   "total": 699800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 202,
   "id_cliente": 20,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-03 18:24:33",
   "total": 449500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 203,
   "id_cliente": 6,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-27 19:11:49",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 204,
   "id_cliente": 32,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-16 17:48:10",
   "total": 1339700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 205,
   "id_cliente": 44,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-25 16:12:01",
   "total": 2599900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 206,
   "id_cliente": 3,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-21 10:04:52",
   "total": 1769200.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 207,
   "id_cliente": 15,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-19 20:25:01",
   "total": 14799800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 208,
   "id_cliente": 4,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-08 20:34:39",
   "total": 2685520.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 209,
   "id_cliente": 34,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-19 18:06:42",
   "total": 28129100.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 210,
   "id_cliente": 14,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-14 08:35:31",
   "total": 3699100.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 211,
   "id_cliente": 12,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-10 15:03:06",
   "total": 18399600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 212,
   "id_cliente": 29,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-16 10:21:22",
   "total": 39900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 213,
   "id_cliente": 27,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-10 19:54:30",
   "total": 15679300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 214,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-06 15:07:56",
   "total": 614400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 215,
   "id_cliente": 28,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-27 19:39:06",
   "total": 239700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 216,
   "id_cliente": 33,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-06 18:59:10",
   "total": 6349450.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 217,
   "id_cliente": 37,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-15 09:29:28",
   "total": 10107410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 218,
   "id_cliente": 15,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-30 13:52:03",
   "total": 2429600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 219,
   "id_cliente": 45,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-17 16:33:23",
   "total": 4249700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 220,
   "id_cliente": 3,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-21 09:48:26",
   "total": 6209300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 221,
   "id_cliente": 21,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-11 18:38:38",
   "total": 159600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 222,
   "id_cliente": 27,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-27 20:08:08",
   "total": 1779600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 223,
   "id_cliente": 45,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-17 10:32:34",
   "total": 569700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 224,
   "id_cliente": 7,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-20 20:00:33",
   "total": 49999500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 225,
   "id_cliente": 19,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-10 08:44:50",
   "total": 79800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 226,
   "id_cliente": 33,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-16 16:24:15",
   "total": 983440.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 227,
   "id_cliente": 46,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-25 11:58:40",
   "total": 1809700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 228,
   "id_cliente": 9,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-21 12:35:16",
   "total": 8619600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 229,
   "id_cliente": 46,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-21 13:04:50",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 230,
   "id_cliente": 35,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-10 10:26:34",
   "total": 109900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 231,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-09 16:30:35",
   "total": 8899500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 232,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-02 14:16:34",
   "total": 2369700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 233,
   "id_cliente": 35,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-25 09:10:49",
   "total": 39900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 234,
   "id_cliente": 50,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-18 19:56:47",
   "total": 2159820.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 235,
   "id_cliente": 17,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-22 08:11:50",
   "total": 259710.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 236,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-15 19:39:04",
   "total": 35910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 237,
   "id_cliente": 43,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-24 14:25:52",
   "total": 479400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 238,
   "id_cliente": 36,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-16 13:00:35",
   "total": 2759700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 239,
   "id_cliente": 12,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-16 16:09:10",
   "total": 4344410.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 240,
   "id_cliente": 32,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-29 11:46:37",
   "total": 22499700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 241,
   "id_cliente": 20,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-27 13:39:42",
   "total": 3039700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 242,
   "id_cliente": 22,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-04 10:43:46",
   "total": 7259500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 243,
   "id_cliente": 41,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-18 11:16:46",
   "total": 1039700.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 244,
   "id_cliente": 26,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-19 20:09:23",
   "total": 169900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 245,
   "id_cliente": 40,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-09 08:42:15",
   "total": 1259500.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 246,
   "id_cliente": 15,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-14 11:48:31",
   "total": 329800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 247,
   "id_cliente": 18,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-23 16:40:53",
   "total": 1569630.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 248,
   "id_cliente": 23,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-30 16:25:22",
   "total": 26939400.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 249,
   "id_cliente": 44,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-27 19:07:30",
   "total": 4399800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 250,
   "id_cliente": 12,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-25 10:16:59",
   "total": 2989700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 251,
   "id_cliente": 50,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-09 20:37:52",
   "total": 2374710.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 252,
   "id_cliente": 39,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-26 14:52:09",
   "total": 10199300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 253,
   "id_cliente": 45,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-19 13:55:02",
   "total": 1769600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 254,
   "id_cliente": 6,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-08 15:49:14",
   "total": 539800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 255,
   "id_cliente": 42,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-03 16:00:24",
   "total": 219900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 256,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-18 14:36:23",
   "total": 979800.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 257,
   "id_cliente": 26,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-28 13:49:45",
   "total": 20059700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 258,
   "id_cliente": 4,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-08 19:43:45",
   "total": 2309600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 259,
   "id_cliente": 19,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-14 17:41:33",
   "total": 2529500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 260,
   "id_cliente": 40,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-11 16:44:14",
   "total": 5290310.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 261,
   "id_cliente": 13,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-31 12:14:38",
   "total": 4319500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 262,
   "id_cliente": 37,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-08 16:52:50",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 263,
   "id_cliente": 30,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-05 20:29:43",
   "total": 639400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 264,
   "id_cliente": 44,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-06 12:05:25",
   "total": 959500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 265,
   "id_cliente": 17,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-24 11:47:15",
   "total": 16013010.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 266,
   "id_cliente": 3,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-05 20:54:34",
   "total": 7960110.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 267,
   "id_cliente": 44,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-17 13:25:55",
   "total": 2199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 268,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-29 09:20:23",
   "total": 4396510.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 269,
   "id_cliente": 25,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-12 16:27:54",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 270,
   "id_cliente": 9,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-06 10:26:31",
   "total": 8071620.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 271,
   "id_cliente": 22,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-12 09:28:47",
   "total": 2799900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 272,
   "id_cliente": 42,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-24 11:36:36",
   "total": 553210.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 273,
   "id_cliente": 22,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-10 10:40:51",
   "total": 9999900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 274,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-16 12:38:41",
   "total": 1679700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 275,
   "id_cliente": 5,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-22 14:06:06",
   "total": 21599320.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 276,
   "id_cliente": 34,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-25 18:08:08",
   "total": 899900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 277,
   "id_cliente": 12,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-12 10:44:34",
   "total": 239800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 278,
   "id_cliente": 17,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-25 12:23:26",
   "total": 1109700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 279,
   "id_cliente": 1,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-17 17:14:50",
   "total": 239800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 280,
   "id_cliente": 16,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-06 09:27:40",
   "total": 10799800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 281,
   "id_cliente": 21,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-30 17:31:12",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 282,
   "id_cliente": 47,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-28 10:45:28",
   "total": 259800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 283,
   "id_cliente": 3,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-07 15:44:50",
   "total": 39900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 284,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-22 12:52:24",
   "total": 10578920.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 285,
   "id_cliente": 31,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-21 16:07:16",
   "total": 4799900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 286,
   "id_cliente": 38,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-07 10:50:17",
   "total": 1919600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 287,
   "id_cliente": 22,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-08 09:43:39",
   "total": 4239400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 288,
   "id_cliente": 17,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-09 13:46:08",
   "total": 4049700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 289,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-12 10:28:18",
   "total": 9509500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 290,
   "id_cliente": 36,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-15 18:31:49",
   "total": 881820.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 291,
   "id_cliente": 32,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-04 08:12:06",
   "total": 2400710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 292,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-18 09:29:51",
   "total": 11207410.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 293,
   "id_cliente": 35,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-28 09:46:14",
   "total": 6679700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 294,
   "id_cliente": 43,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-03 18:29:44",
   "total": 829800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 295,
   "id_cliente": 24,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-23 16:20:54",
   "total": 319600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 296,
   "id_cliente": 47,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-27 15:25:00",
   "total": 7619200.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 297,
   "id_cliente": 38,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-08 12:23:56",
   "total": 909800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 298,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-27 19:36:52",
   "total": 2144100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 299,
   "id_cliente": 41,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-05 08:40:49",
   "total": 1179600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 300,
   "id_cliente": 33,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-26 20:38:36",
   "total": 2499900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 301,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-21 14:16:05",
   "total": 459600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 302,
   "id_cliente": 50,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-06 11:04:17",
   "total": 599600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 303,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-25 17:09:28",
   "total": 24809100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 304,
   "id_cliente": 14,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-09 19:34:13",
   "total": 3349700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 305,
   "id_cliente": 42,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-09 12:03:29",
   "total": 17089050.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 306,
   "id_cliente": 33,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-17 09:11:12",
   "total": 1623020.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 307,
   "id_cliente": 25,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-19 18:16:56",
   "total": 71820.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 308,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-09 18:39:55",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 309,
   "id_cliente": 35,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-25 18:08:37",
   "total": 13329400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 310,
   "id_cliente": 8,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-13 16:34:46",
   "total": 1539500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 311,
   "id_cliente": 18,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-04 20:39:39",
   "total": 14900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 312,
   "id_cliente": 24,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-05 15:45:41",
   "total": 3099900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 313,
   "id_cliente": 13,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-12 11:47:42",
   "total": 2729200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 314,
   "id_cliente": 46,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-27 16:41:56",
   "total": 1299900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 315,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-14 16:24:33",
   "total": 11359700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 316,
   "id_cliente": 8,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-27 09:46:32",
   "total": 80910.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 317,
   "id_cliente": 13,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-28 17:57:45",
   "total": 10279700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 318,
   "id_cliente": 36,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-11 17:10:24",
   "total": 17314500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 319,
   "id_cliente": 17,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-24 08:39:48",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 320,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-02 15:26:28",
   "total": 4174810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 321,
   "id_cliente": 39,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-12 18:36:53",
   "total": 27409040.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 322,
   "id_cliente": 36,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-09 20:27:53",
   "total": 489900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 323,
   "id_cliente": 37,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-26 17:03:06",
   "total": 3179400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 324,
   "id_cliente": 2,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-17 11:00:07",
   "total": 4189600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 325,
   "id_cliente": 36,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-21 12:19:32",
   "total": 2699500.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 326,
   "id_cliente": 3,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-23 15:58:30",
   "total": 3399600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 327,
   "id_cliente": 35,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-19 18:20:35",
   "total": 9789500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 328,
   "id_cliente": 46,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-21 19:54:20",
   "total": 804810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 329,
   "id_cliente": 2,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-24 09:28:32",
   "total": 1369500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 330,
   "id_cliente": 3,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-13 10:13:46",
   "total": 6199800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 331,
   "id_cliente": 3,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-26 13:29:56",
   "total": 589600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 332,
   "id_cliente": 8,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-24 20:28:42",
   "total": 4169800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 333,
   "id_cliente": 5,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-15 17:15:10",
   "total": 2429730.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 334,
   "id_cliente": 26,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-10 08:05:27",
   "total": 4949600.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 335,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-31 17:08:05",
   "total": 7959200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 336,
   "id_cliente": 8,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-26 08:04:30",
   "total": 199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 337,
   "id_cliente": 20,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-31 18:04:50",
   "total": 1339700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 338,
   "id_cliente": 16,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-23 13:34:44",
   "total": 4989800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 339,
   "id_cliente": 39,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-18 12:25:04",
   "total": 395820.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 340,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-08 17:57:48",
   "total": 1899900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 341,
   "id_cliente": 44,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-25 12:36:50",
   "total": 17099200.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 342,
   "id_cliente": 2,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-03 09:55:18",
   "total": 589700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 343,
   "id_cliente": 43,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-18 10:18:55",
   "total": 2269100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 344,
   "id_cliente": 40,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-29 17:59:27",
   "total": 3677810.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 345,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-09 12:26:59",
   "total": 3599440.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 346,
   "id_cliente": 34,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-14 15:33:05",
   "total": 359500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 347,
   "id_cliente": 27,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-12 17:46:21",
   "total": 1499800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 348,
   "id_cliente": 31,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-25 12:03:40",
   "total": 3469500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 349,
   "id_cliente": 39,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-08 08:47:07",
   "total": 7699700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 350,
   "id_cliente": 39,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-12 13:05:09",
   "total": 1759700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 351,
   "id_cliente": 4,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-17 20:52:07",
   "total": 759500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 352,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-16 18:02:06",
   "total": 10479300.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 353,
   "id_cliente": 1,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-27 10:20:35",
   "total": 1099900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 354,
   "id_cliente": 40,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-07 11:02:01",
   "total": 1499800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 355,
   "id_cliente": 9,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-03 09:54:38",
   "total": 11679200.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 356,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-22 12:49:03",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 357,
   "id_cliente": 42,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-24 17:25:11",
   "total": 9099700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 358,
   "id_cliente": 32,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-07 20:28:01",
   "total": 2059800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 359,
   "id_cliente": 50,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-06 14:54:46",
   "total": 5899700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 360,
   "id_cliente": 22,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-16 09:23:34",
   "total": 79900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 361,
   "id_cliente": 41,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-19 14:57:06",
   "total": 3099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 362,
   "id_cliente": 5,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-02 11:31:24",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 363,
   "id_cliente": 22,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-08 08:21:03",
   "total": 147630.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 364,
   "id_cliente": 31,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-09 15:41:01",
   "total": 4129800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 365,
   "id_cliente": 15,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-29 17:51:39",
   "total": 5819100.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 366,
   "id_cliente": 16,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-06 16:10:28",
   "total": 29799630.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 367,
   "id_cliente": 50,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-17 12:26:44",
   "total": 1659500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 368,
   "id_cliente": 20,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-08 17:05:40",
   "total": 8079200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 369,
   "id_cliente": 24,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-13 08:03:41",
   "total": 7859620.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 370,
   "id_cliente": 48,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-29 13:26:12",
   "total": 269700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 371,
   "id_cliente": 32,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-29 09:30:37",
   "total": 439700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 372,
   "id_cliente": 45,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-24 13:08:02",
   "total": 549800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 373,
   "id_cliente": 15,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-07 10:36:35",
   "total": 1799800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 374,
   "id_cliente": 16,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-21 19:55:15",
   "total": 10449420.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 375,
   "id_cliente": 36,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-27 15:15:05",
   "total": 6289350.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 376,
   "id_cliente": 30,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-29 19:37:01",
   "total": 2997420.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 377,
   "id_cliente": 35,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-18 12:44:39",
   "total": 3359710.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 378,
   "id_cliente": 36,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-16 16:45:04",
   "total": 319800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 379,
   "id_cliente": 18,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-30 13:22:57",
   "total": 10089700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 380,
   "id_cliente": 44,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-27 17:23:51",
   "total": 12039540.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 381,
   "id_cliente": 14,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-10 15:09:55",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 382,
   "id_cliente": 42,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-06 14:28:47",
   "total": 979800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 383,
   "id_cliente": 21,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-30 18:41:50",
   "total": 329800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 384,
   "id_cliente": 4,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-04 13:18:49",
   "total": 4139100.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 385,
   "id_cliente": 12,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-05 15:16:23",
   "total": 109900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 386,
   "id_cliente": 2,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-17 12:07:58",
   "total": 14868700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 387,
   "id_cliente": 29,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-10 20:36:46",
   "total": 71910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 388,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-09 11:28:22",
   "total": 13410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 389,
   "id_cliente": 6,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-18 15:43:42",
   "total": 2798510.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 390,
   "id_cliente": 29,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-28 15:47:26",
   "total": 3189700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 391,
   "id_cliente": 1,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-02 20:24:05",
   "total": 699500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 392,
   "id_cliente": 20,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-04 12:53:37",
   "total": 1099900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 393,
   "id_cliente": 43,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-13 15:07:41",
   "total": 9599800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 394,
   "id_cliente": 38,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-21 17:47:23",
   "total": 4859800.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 395,
   "id_cliente": 30,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-29 08:09:20",
   "total": 14049500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 396,
   "id_cliente": 11,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-09 09:38:48",
   "total": 79800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 397,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-17 17:22:52",
   "total": 17999700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 398,
   "id_cliente": 34,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-24 17:44:53",
   "total": 2799900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 399,
   "id_cliente": 39,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-04 10:52:28",
   "total": 7799700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 400,
   "id_cliente": 9,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-01 12:08:13",
   "total": 1619820.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 401,
   "id_cliente": 4,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-29 18:32:37",
   "total": 16469310.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 402,
   "id_cliente": 11,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-14 17:22:22",
   "total": 3279150.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 403,
   "id_cliente": 45,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-27 19:30:23",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 404,
   "id_cliente": 15,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-02 14:13:32",
   "total": 2599900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 405,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-16 16:46:02",
   "total": 3759500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 406,
   "id_cliente": 1,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-02 18:23:11",
   "total": 6979350.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 407,
   "id_cliente": 26,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-23 13:12:38",
   "total": 2409200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 408,
   "id_cliente": 7,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-05 10:49:29",
   "total": 7999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 409,
   "id_cliente": 25,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-08 18:01:11",
   "total": 49900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 410,
   "id_cliente": 32,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-31 11:18:42",
   "total": 2949600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 411,
   "id_cliente": 3,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-23 14:28:29",
   "total": 13309500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 412,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-24 10:32:03",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 413,
   "id_cliente": 2,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-02 12:20:03",
   "total": 244810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 414,
   "id_cliente": 42,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-30 11:15:15",
   "total": 499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 415,
   "id_cliente": 28,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-13 15:42:55",
   "total": 9449300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 416,
   "id_cliente": 17,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-23 16:13:18",
   "total": 4607730.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 417,
   "id_cliente": 23,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-16 15:27:13",
   "total": 879700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 418,
   "id_cliente": 41,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-21 10:56:01",
   "total": 1779600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 419,
   "id_cliente": 10,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-14 11:23:29",
   "total": 8339700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 420,
   "id_cliente": 16,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-12 17:15:25",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 421,
   "id_cliente": 18,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-16 08:12:10",
   "total": 3979500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 422,
   "id_cliente": 5,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-25 13:38:19",
   "total": 2759800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 423,
   "id_cliente": 34,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-21 17:49:59",
   "total": 2339500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 424,
   "id_cliente": 38,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-27 15:26:16",
   "total": 329900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 425,
   "id_cliente": 24,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-14 20:59:09",
   "total": 8699400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 426,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-25 14:00:58",
   "total": 29999700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 427,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-15 14:50:02",
   "total": 619800.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 428,
   "id_cliente": 27,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-09 16:04:22",
   "total": 1499700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 429,
   "id_cliente": 11,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-23 17:05:07",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 430,
   "id_cliente": 21,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-06 18:26:50",
   "total": 1679600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 431,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-09 16:41:39",
   "total": 0.0,
   "metodo_pago": "Nequi",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 432,
   "id_cliente": 40,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-30 10:03:25",
   "total": 199900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 433,
   "id_cliente": 32,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-23 15:52:43",
   "total": 2019100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 434,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-22 10:26:50",
   "total": 1118410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 435,
   "id_cliente": 4,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-01 09:35:03",
   "total": 1409700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 436,
   "id_cliente": 9,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-09 14:42:23",
   "total": 19598700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 437,
   "id_cliente": 17,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-04 14:18:57",
   "total": 2089610.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 438,
   "id_cliente": 11,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-19 08:30:16",
   "total": 249500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Marketplace"
  },
  {
   "id_venta": 439,
   "id_cliente": 8,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-29 19:55:09",
   "total": 339800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 440,
   "id_cliente": 1,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-20 17:13:37",
   "total": 4439300.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 441,
   "id_cliente": 46,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-12 08:05:29",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 442,
   "id_cliente": 40,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-05 13:02:41",
   "total": 10689220.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 443,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-09 10:24:49",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 444,
   "id_cliente": 20,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-19 14:47:51",
   "total": 3299700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 445,
   "id_cliente": 49,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-25 17:27:05",
   "total": 3269800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 446,
   "id_cliente": 42,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-12 15:33:40",
   "total": 6599700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 447,
   "id_cliente": 33,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-24 09:58:02",
   "total": 1649700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 448,
   "id_cliente": 46,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-12 08:05:26",
   "total": 4899500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 449,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-05 12:55:43",
   "total": 899900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 450,
   "id_cliente": 32,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-19 19:38:46",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 451,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-23 19:43:25",
   "total": 1649700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 452,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-15 11:27:53",
   "total": 24399600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 453,
   "id_cliente": 19,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-09 17:15:12",
   "total": 1214350.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 454,
   "id_cliente": 32,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-07 18:57:52",
   "total": 7499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 455,
   "id_cliente": 42,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-02 09:31:39",
   "total": 3249400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 456,
   "id_cliente": 19,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-19 15:08:56",
   "total": 12799700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 457,
   "id_cliente": 16,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-04 14:31:19",
   "total": 39900.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 458,
   "id_cliente": 22,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-09 08:51:04",
   "total": 1049700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 459,
   "id_cliente": 7,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-27 16:38:42",
   "total": 15499600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 460,
   "id_cliente": 11,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-03 11:58:23",
   "total": 5417320.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 461,
   "id_cliente": 18,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-16 16:10:05",
   "total": 99800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 462,
   "id_cliente": 27,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-01 10:51:27",
   "total": 0.0,
   "metodo_pago": "Transferencia",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 463,
   "id_cliente": 50,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-25 08:28:09",
   "total": 199500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 464,
   "id_cliente": 43,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-19 14:48:02",
   "total": 1629500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 465,
   "id_cliente": 34,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-31 08:52:17",
   "total": 2339700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 466,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-23 12:05:02",
   "total": 199800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 467,
   "id_cliente": 35,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-13 10:01:01",
   "total": 18978900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 468,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-29 17:45:57",
   "total": 2759700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 469,
   "id_cliente": 28,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-28 09:09:45",
   "total": 8599800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 470,
   "id_cliente": 41,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-13 12:37:31",
   "total": 12089700.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 471,
   "id_cliente": 3,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-28 11:29:30",
   "total": 4889800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 472,
   "id_cliente": 19,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-07 12:23:19",
   "total": 289800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 473,
   "id_cliente": 37,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-30 08:26:30",
   "total": 1659700.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 474,
   "id_cliente": 47,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-21 15:09:55",
   "total": 1539600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 475,
   "id_cliente": 46,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-16 09:55:10",
   "total": 5239700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 476,
   "id_cliente": 31,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-17 16:12:48",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 477,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-29 15:05:51",
   "total": 296910.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 478,
   "id_cliente": 6,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-16 13:24:16",
   "total": 14900.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 479,
   "id_cliente": 12,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-16 08:39:20",
   "total": 419900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 480,
   "id_cliente": 49,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-03 08:12:15",
   "total": 3499900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 481,
   "id_cliente": 41,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-20 15:01:26",
   "total": 9299700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 482,
   "id_cliente": 33,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-26 09:54:40",
   "total": 1299900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 483,
   "id_cliente": 30,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-23 15:02:00",
   "total": 2759410.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 484,
   "id_cliente": 9,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-17 19:07:53",
   "total": 1539300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 485,
   "id_cliente": 45,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-29 13:01:58",
   "total": 6971210.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 486,
   "id_cliente": 23,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-22 15:43:07",
   "total": 7059700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 487,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-03 11:05:52",
   "total": 5669100.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 488,
   "id_cliente": 9,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-25 10:04:37",
   "total": 1679400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 489,
   "id_cliente": 21,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-23 18:03:54",
   "total": 368730.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 490,
   "id_cliente": 1,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-19 16:28:20",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 491,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-23 11:10:21",
   "total": 2199500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 492,
   "id_cliente": 50,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-14 20:15:04",
   "total": 10499700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 493,
   "id_cliente": 4,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-28 09:50:08",
   "total": 3499900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 494,
   "id_cliente": 15,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-09 17:48:26",
   "total": 8499700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 495,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-01 11:06:06",
   "total": 169900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 496,
   "id_cliente": 9,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-09 15:11:15",
   "total": 806410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 497,
   "id_cliente": 13,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-24 08:27:22",
   "total": 1799800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 498,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-04 17:36:21",
   "total": 10099400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 499,
   "id_cliente": 14,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-27 20:47:24",
   "total": 2799900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 500,
   "id_cliente": 49,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-24 11:40:37",
   "total": 2199800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 501,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-22 11:11:12",
   "total": 5239700.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 502,
   "id_cliente": 28,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-15 20:39:56",
   "total": 39900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 503,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-04 18:15:58",
   "total": 399800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 504,
   "id_cliente": 14,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-11 17:56:31",
   "total": 439800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 505,
   "id_cliente": 30,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-11 13:31:33",
   "total": 2179600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 506,
   "id_cliente": 20,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-27 11:25:13",
   "total": 2571810.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 507,
   "id_cliente": 40,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-30 08:29:32",
   "total": 1250510.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 508,
   "id_cliente": 6,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-09 16:34:41",
   "total": 549900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 509,
   "id_cliente": 50,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-07 12:47:52",
   "total": 1799500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 510,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-01 18:32:48",
   "total": 999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 511,
   "id_cliente": 13,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-30 09:20:54",
   "total": 2879800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 512,
   "id_cliente": 23,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-06 15:51:42",
   "total": 263610.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 513,
   "id_cliente": 39,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-27 17:40:51",
   "total": 1449800.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 514,
   "id_cliente": 36,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-27 10:06:43",
   "total": 22499700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 515,
   "id_cliente": 34,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-25 11:18:42",
   "total": 89900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 516,
   "id_cliente": 25,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-06 15:47:04",
   "total": 11649700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 517,
   "id_cliente": 26,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-09 15:04:52",
   "total": 9699500.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 518,
   "id_cliente": 26,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-30 19:50:19",
   "total": 549800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 519,
   "id_cliente": 41,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-04 10:17:56",
   "total": 549400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 520,
   "id_cliente": 41,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-15 15:01:04",
   "total": 3299800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 521,
   "id_cliente": 16,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-05 09:35:42",
   "total": 5599800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 522,
   "id_cliente": 11,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-04 16:47:25",
   "total": 7349700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 523,
   "id_cliente": 43,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-16 20:33:41",
   "total": 14900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 524,
   "id_cliente": 13,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-06 13:58:15",
   "total": 8199600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 525,
   "id_cliente": 21,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-18 16:06:52",
   "total": 4649810.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 526,
   "id_cliente": 15,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-18 14:13:29",
   "total": 749900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 527,
   "id_cliente": 37,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-08 09:45:34",
   "total": 699600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 528,
   "id_cliente": 31,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-27 13:54:42",
   "total": 1549400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 529,
   "id_cliente": 20,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-08 20:57:07",
   "total": 109900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 530,
   "id_cliente": 47,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-06 08:15:59",
   "total": 6249700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 531,
   "id_cliente": 16,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-08 19:21:21",
   "total": 79800.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 532,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-09 10:28:40",
   "total": 2749800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 533,
   "id_cliente": 28,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-25 11:32:05",
   "total": 1299900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 534,
   "id_cliente": 31,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-13 11:17:55",
   "total": 829700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 535,
   "id_cliente": 28,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-04 08:48:24",
   "total": 159900.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 536,
   "id_cliente": 36,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-21 15:18:24",
   "total": 549900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 537,
   "id_cliente": 27,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-07 15:25:59",
   "total": 22949610.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 538,
   "id_cliente": 28,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-25 10:12:48",
   "total": 678410.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 539,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-04 18:45:43",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 540,
   "id_cliente": 46,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-12 20:05:41",
   "total": 1209700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 541,
   "id_cliente": 38,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-17 18:56:24",
   "total": 8614400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 542,
   "id_cliente": 27,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-04 09:49:44",
   "total": 10519500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 543,
   "id_cliente": 49,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-25 08:47:11",
   "total": 9699600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 544,
   "id_cliente": 38,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-13 09:21:01",
   "total": 199600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 545,
   "id_cliente": 1,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-14 09:13:33",
   "total": 3549200.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 546,
   "id_cliente": 7,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-18 13:55:21",
   "total": 23749200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 547,
   "id_cliente": 41,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-17 18:12:00",
   "total": 1599600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 548,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-02 18:54:44",
   "total": 439700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 549,
   "id_cliente": 11,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-23 16:55:29",
   "total": 19999800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 550,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-26 09:27:45",
   "total": 159900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 551,
   "id_cliente": 35,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-22 09:42:08",
   "total": 17394100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 552,
   "id_cliente": 19,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-02 11:16:07",
   "total": 4799900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 553,
   "id_cliente": 1,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-23 14:36:47",
   "total": 5784400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 554,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-28 10:38:18",
   "total": 119900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 555,
   "id_cliente": 22,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-28 19:24:03",
   "total": 4489300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 556,
   "id_cliente": 28,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-13 16:25:21",
   "total": 533610.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 557,
   "id_cliente": 4,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-25 17:55:51",
   "total": 5259520.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 558,
   "id_cliente": 44,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-24 10:24:27",
   "total": 3499900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 559,
   "id_cliente": 41,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-29 17:27:09",
   "total": 2999600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 560,
   "id_cliente": 6,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-08 20:42:42",
   "total": 9309600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 561,
   "id_cliente": 38,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-27 19:47:06",
   "total": 2339910.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 562,
   "id_cliente": 45,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-18 10:25:52",
   "total": 15979600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 563,
   "id_cliente": 12,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-26 18:57:07",
   "total": 199900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 564,
   "id_cliente": 3,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-24 12:54:48",
   "total": 1649500.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 565,
   "id_cliente": 32,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-18 15:08:36",
   "total": 809800.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 566,
   "id_cliente": 36,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-19 11:08:38",
   "total": 1179800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 567,
   "id_cliente": 10,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-08 18:27:44",
   "total": 889600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 568,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-23 17:15:04",
   "total": 2499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 569,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-10 20:14:17",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 570,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-30 09:11:33",
   "total": 599700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 571,
   "id_cliente": 11,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-06 09:57:03",
   "total": 1699400.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 572,
   "id_cliente": 37,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-19 10:09:24",
   "total": 2089700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 573,
   "id_cliente": 15,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-21 16:45:56",
   "total": 20179510.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 574,
   "id_cliente": 28,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-07 20:55:00",
   "total": 11999300.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 575,
   "id_cliente": 39,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-16 18:38:02",
   "total": 3719800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 576,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-20 15:24:10",
   "total": 8849200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 577,
   "id_cliente": 32,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-13 15:57:39",
   "total": 6649600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 578,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-04 16:32:57",
   "total": 3159500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 579,
   "id_cliente": 23,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-19 15:10:08",
   "total": 159900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 580,
   "id_cliente": 13,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-27 08:10:42",
   "total": 459600.0,
   "metodo_pago": "Nequi",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 581,
   "id_cliente": 25,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-09 19:59:47",
   "total": 169900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 582,
   "id_cliente": 48,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-17 13:27:38",
   "total": 6499600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 583,
   "id_cliente": 46,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-21 14:12:30",
   "total": 8627120.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 584,
   "id_cliente": 28,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-13 11:14:21",
   "total": 109900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 585,
   "id_cliente": 4,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-19 11:20:57",
   "total": 899900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 586,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-20 15:23:21",
   "total": 867610.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 587,
   "id_cliente": 42,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-05 09:02:37",
   "total": 2849500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 588,
   "id_cliente": 29,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-24 13:57:23",
   "total": 13719600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 589,
   "id_cliente": 33,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-07 18:34:55",
   "total": 975710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 590,
   "id_cliente": 17,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-12 19:46:33",
   "total": 419900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 591,
   "id_cliente": 18,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-14 18:09:56",
   "total": 674910.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 592,
   "id_cliente": 21,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-31 18:38:23",
   "total": 1899900.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 593,
   "id_cliente": 18,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-11 13:14:46",
   "total": 9349200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 594,
   "id_cliente": 49,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-09 18:51:54",
   "total": 5899700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 595,
   "id_cliente": 19,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-26 19:11:41",
   "total": 25049500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 596,
   "id_cliente": 25,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-07 17:06:24",
   "total": 6414600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 597,
   "id_cliente": 49,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-25 11:08:30",
   "total": 79800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 598,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-04 08:52:02",
   "total": 419900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 599,
   "id_cliente": 15,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-10 13:41:18",
   "total": 5219800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 600,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-03 13:59:59",
   "total": 369800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 601,
   "id_cliente": 43,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-01 12:58:31",
   "total": 6599700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 602,
   "id_cliente": 47,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-16 10:24:28",
   "total": 12919300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 603,
   "id_cliente": 22,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-17 17:50:40",
   "total": 269700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 604,
   "id_cliente": 37,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-29 19:26:33",
   "total": 16608930.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 605,
   "id_cliente": 15,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-19 11:13:52",
   "total": 159900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 606,
   "id_cliente": 43,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-07 08:44:06",
   "total": 1799910.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 607,
   "id_cliente": 12,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-26 14:09:48",
   "total": 179800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 608,
   "id_cliente": 8,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-16 19:00:18",
   "total": 9999900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 609,
   "id_cliente": 17,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-25 15:35:45",
   "total": 14680110.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 610,
   "id_cliente": 24,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-15 10:03:51",
   "total": 3299800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 611,
   "id_cliente": 13,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-06 20:58:19",
   "total": 23218800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 612,
   "id_cliente": 48,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-23 09:21:26",
   "total": 4499700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 613,
   "id_cliente": 46,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-28 18:09:49",
   "total": 504800.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 614,
   "id_cliente": 25,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-20 19:49:43",
   "total": 899550.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 615,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-07 10:49:55",
   "total": 7499900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 616,
   "id_cliente": 50,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-26 09:11:45",
   "total": 12619500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 617,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-10 13:05:43",
   "total": 6739620.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 618,
   "id_cliente": 5,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-28 10:36:25",
   "total": 699600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 619,
   "id_cliente": 26,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-13 20:27:12",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 620,
   "id_cliente": 10,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-13 16:09:30",
   "total": 846410.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 621,
   "id_cliente": 41,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-26 14:17:16",
   "total": 119900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 622,
   "id_cliente": 4,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-27 12:11:53",
   "total": 549900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 623,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-02 16:44:50",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 624,
   "id_cliente": 43,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-29 17:09:20",
   "total": 5639700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 625,
   "id_cliente": 41,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-27 10:40:28",
   "total": 40689410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 626,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-05 08:19:57",
   "total": 89800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 627,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-29 10:35:38",
   "total": 499500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 628,
   "id_cliente": 27,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-28 08:39:59",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 629,
   "id_cliente": 14,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-21 12:54:26",
   "total": 19389000.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 630,
   "id_cliente": 27,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-19 12:19:53",
   "total": 219800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 631,
   "id_cliente": 16,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-04 10:36:27",
   "total": 4059300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 632,
   "id_cliente": 9,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-02 09:45:51",
   "total": 1171810.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 633,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-06 18:49:37",
   "total": 6139600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 634,
   "id_cliente": 35,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-18 11:19:12",
   "total": 3499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 635,
   "id_cliente": 8,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-09 17:55:06",
   "total": 3299900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 636,
   "id_cliente": 32,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-04 11:25:06",
   "total": 89900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 637,
   "id_cliente": 20,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-27 20:10:11",
   "total": 26349100.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 638,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-13 10:13:55",
   "total": 239600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 639,
   "id_cliente": 46,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-04 11:05:22",
   "total": 12139100.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 640,
   "id_cliente": 48,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-05 15:27:38",
   "total": 249800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 641,
   "id_cliente": 27,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-12 16:16:37",
   "total": 2839800.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 642,
   "id_cliente": 10,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-03 18:23:23",
   "total": 1199900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 643,
   "id_cliente": 19,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-02 16:04:24",
   "total": 15329700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 644,
   "id_cliente": 32,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-24 11:12:03",
   "total": 1127810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 645,
   "id_cliente": 19,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-28 08:58:29",
   "total": 6809510.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 646,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-23 15:39:03",
   "total": 19809210.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 647,
   "id_cliente": 4,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-18 08:59:44",
   "total": 1099900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 648,
   "id_cliente": 38,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-07 10:59:08",
   "total": 289800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 649,
   "id_cliente": 50,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-20 15:17:20",
   "total": 159800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 650,
   "id_cliente": 45,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-16 19:54:13",
   "total": 2189600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 651,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-22 19:29:41",
   "total": 3814200.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 652,
   "id_cliente": 34,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-27 08:30:42",
   "total": 2749800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 653,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-06 09:03:41",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 654,
   "id_cliente": 8,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-23 11:07:14",
   "total": 989600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 655,
   "id_cliente": 45,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-29 19:52:56",
   "total": 857810.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 656,
   "id_cliente": 45,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-10 12:54:58",
   "total": 1079910.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 657,
   "id_cliente": 12,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-02 14:21:01",
   "total": 199600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 658,
   "id_cliente": 2,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-06 15:07:02",
   "total": 3999900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 659,
   "id_cliente": 23,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-28 15:31:47",
   "total": 1249300.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 660,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-26 16:46:40",
   "total": 189900.0,
   "metodo_pago": "Daviplata",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 661,
   "id_cliente": 48,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-29 14:23:13",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 662,
   "id_cliente": 29,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-13 18:43:34",
   "total": 270810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 663,
   "id_cliente": 30,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-07 09:27:50",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 664,
   "id_cliente": 10,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-26 10:29:43",
   "total": 143910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 665,
   "id_cliente": 32,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-15 17:07:03",
   "total": 2599900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 666,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-09 18:49:35",
   "total": 2659800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 667,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-14 14:27:25",
   "total": 919800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 668,
   "id_cliente": 20,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-24 12:19:05",
   "total": 4559500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 669,
   "id_cliente": 27,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-31 13:27:29",
   "total": 7649600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 670,
   "id_cliente": 26,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-25 12:03:48",
   "total": 8220520.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 671,
   "id_cliente": 46,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-30 18:32:47",
   "total": 8709060.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 672,
   "id_cliente": 31,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-28 11:13:06",
   "total": 39900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 673,
   "id_cliente": 40,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-03 16:16:52",
   "total": 8599700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 674,
   "id_cliente": 43,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-18 15:18:18",
   "total": 4059800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 675,
   "id_cliente": 38,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-03 17:24:00",
   "total": 2649800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 676,
   "id_cliente": 33,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-03 16:54:55",
   "total": 219900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 677,
   "id_cliente": 9,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-25 13:29:45",
   "total": 219900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 678,
   "id_cliente": 46,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-06 18:11:36",
   "total": 3419820.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 679,
   "id_cliente": 7,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-11 19:10:14",
   "total": 29800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 680,
   "id_cliente": 12,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-03 09:57:56",
   "total": 14839620.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 681,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-11 10:20:06",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 682,
   "id_cliente": 28,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-30 11:47:10",
   "total": 6199800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 683,
   "id_cliente": 35,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-04 20:26:36",
   "total": 2269500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 684,
   "id_cliente": 28,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-08 20:04:28",
   "total": 7919820.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 685,
   "id_cliente": 23,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-17 12:24:45",
   "total": 5640510.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 686,
   "id_cliente": 17,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-29 09:37:30",
   "total": 13109300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 687,
   "id_cliente": 3,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-07 19:53:48",
   "total": 2659700.0,
   "metodo_pago": "Daviplata",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 688,
   "id_cliente": 23,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-08 16:14:41",
   "total": 3499900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 689,
   "id_cliente": 25,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-23 16:38:55",
   "total": 589500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 690,
   "id_cliente": 38,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-23 11:14:05",
   "total": 5589510.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 691,
   "id_cliente": 16,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-23 13:38:41",
   "total": 9819400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 692,
   "id_cliente": 19,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-20 13:49:35",
   "total": 10599500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 693,
   "id_cliente": 15,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-25 10:53:33",
   "total": 8269610.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 694,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-14 17:24:19",
   "total": 4687620.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 695,
   "id_cliente": 17,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-06 20:57:21",
   "total": 1309500.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 696,
   "id_cliente": 37,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-22 16:29:27",
   "total": 11829240.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 697,
   "id_cliente": 50,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-19 12:50:41",
   "total": 2969910.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 698,
   "id_cliente": 31,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-06 15:02:22",
   "total": 9099600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 699,
   "id_cliente": 44,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-14 18:02:11",
   "total": 599500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 700,
   "id_cliente": 23,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-08 18:54:54",
   "total": 7669800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 701,
   "id_cliente": 19,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-18 09:41:27",
   "total": 5189400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 702,
   "id_cliente": 25,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-29 19:22:13",
   "total": 8339700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 703,
   "id_cliente": 34,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-18 19:07:54",
   "total": 1099800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 704,
   "id_cliente": 15,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-05 20:49:23",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 705,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-25 19:56:26",
   "total": 5639300.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 706,
   "id_cliente": 17,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-16 18:08:38",
   "total": 2199800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 707,
   "id_cliente": 27,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-28 08:10:07",
   "total": 5579820.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 708,
   "id_cliente": 34,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-15 09:08:32",
   "total": 599600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 709,
   "id_cliente": 5,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-08 09:46:02",
   "total": 639500.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 710,
   "id_cliente": 38,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-25 10:57:00",
   "total": 159900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 711,
   "id_cliente": 22,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-28 11:19:31",
   "total": 2585140.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 712,
   "id_cliente": 37,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-26 14:33:17",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 713,
   "id_cliente": 15,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-09 17:48:06",
   "total": 18129240.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 714,
   "id_cliente": 47,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-25 12:36:27",
   "total": 359700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 715,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-22 09:55:08",
   "total": 7499900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 716,
   "id_cliente": 33,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-13 15:40:47",
   "total": 1099700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 717,
   "id_cliente": 16,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-13 18:40:00",
   "total": 899900.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 718,
   "id_cliente": 41,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-08 12:08:12",
   "total": 7499900.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 719,
   "id_cliente": 17,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-18 08:26:44",
   "total": 6859600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 720,
   "id_cliente": 35,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-12 14:38:22",
   "total": 2499500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 721,
   "id_cliente": 39,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-04 20:55:31",
   "total": 89900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 722,
   "id_cliente": 26,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-09 18:20:26",
   "total": 1255720.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 723,
   "id_cliente": 41,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-15 16:13:49",
   "total": 3119700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 724,
   "id_cliente": 4,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-02 16:04:41",
   "total": 539800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 725,
   "id_cliente": 3,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-22 19:15:00",
   "total": 23259600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 726,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-08 10:52:47",
   "total": 8339500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 727,
   "id_cliente": 28,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-06 12:50:20",
   "total": 2233310.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 728,
   "id_cliente": 7,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-07 20:34:45",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 729,
   "id_cliente": 37,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-02 15:23:30",
   "total": 15219430.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 730,
   "id_cliente": 45,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-29 10:02:20",
   "total": 229800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 731,
   "id_cliente": 48,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-04 16:35:54",
   "total": 2199900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 732,
   "id_cliente": 8,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-15 11:28:55",
   "total": 8069600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 733,
   "id_cliente": 21,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-18 18:17:33",
   "total": 2349500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 734,
   "id_cliente": 1,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-05 19:53:30",
   "total": 12826210.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 735,
   "id_cliente": 20,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-15 14:37:46",
   "total": 1429700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 736,
   "id_cliente": 34,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-10 17:06:08",
   "total": 809700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 737,
   "id_cliente": 15,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-02 11:10:00",
   "total": 2199900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 738,
   "id_cliente": 43,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-15 20:28:27",
   "total": 234800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 739,
   "id_cliente": 14,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-16 09:56:38",
   "total": 1639500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 740,
   "id_cliente": 23,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-05 15:49:42",
   "total": 5319000.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 741,
   "id_cliente": 3,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-09 08:38:17",
   "total": 19048700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 742,
   "id_cliente": 49,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-04 19:55:41",
   "total": 269900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 743,
   "id_cliente": 8,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-25 14:53:54",
   "total": 11638800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 744,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-05 16:00:42",
   "total": 2489600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 745,
   "id_cliente": 1,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-13 19:53:53",
   "total": 2309810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 746,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-26 10:20:37",
   "total": 10319400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 747,
   "id_cliente": 4,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-21 19:08:19",
   "total": 839800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 748,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-24 10:18:16",
   "total": 219900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 749,
   "id_cliente": 38,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-26 10:02:53",
   "total": 519600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 750,
   "id_cliente": 14,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-09 20:13:16",
   "total": 3499800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 751,
   "id_cliente": 41,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-12 13:44:06",
   "total": 659700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 752,
   "id_cliente": 35,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-03 12:10:29",
   "total": 449700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 753,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-04 18:25:19",
   "total": 249500.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 754,
   "id_cliente": 37,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-19 19:33:12",
   "total": 3409400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 755,
   "id_cliente": 50,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-12 18:35:54",
   "total": 99800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 756,
   "id_cliente": 21,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-05 09:24:08",
   "total": 1869600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 757,
   "id_cliente": 24,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-18 20:15:23",
   "total": 7719800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 758,
   "id_cliente": 12,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-27 13:24:41",
   "total": 1189800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 759,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-25 13:43:46",
   "total": 379500.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 760,
   "id_cliente": 8,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-17 12:47:40",
   "total": 8649300.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 761,
   "id_cliente": 40,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-02 12:12:32",
   "total": 10259400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 762,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-08 15:20:19",
   "total": 12099500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 763,
   "id_cliente": 47,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-29 11:58:52",
   "total": 519700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 764,
   "id_cliente": 28,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-29 18:47:19",
   "total": 0.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 765,
   "id_cliente": 28,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-18 09:53:58",
   "total": 1371720.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 766,
   "id_cliente": 18,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-21 19:49:11",
   "total": 89900.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 767,
   "id_cliente": 30,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-19 10:17:17",
   "total": 1899900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 768,
   "id_cliente": 35,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-29 18:38:21",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 769,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-08 11:34:44",
   "total": 3019500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 770,
   "id_cliente": 19,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-22 20:01:48",
   "total": 8799800.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 771,
   "id_cliente": 27,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-13 19:25:35",
   "total": 219800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 772,
   "id_cliente": 21,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-26 18:48:40",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 773,
   "id_cliente": 22,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-14 12:00:34",
   "total": 729700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 774,
   "id_cliente": 21,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-24 19:26:01",
   "total": 5239100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 775,
   "id_cliente": 30,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-16 08:13:36",
   "total": 1589700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 776,
   "id_cliente": 44,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-21 08:47:02",
   "total": 359600.0,
   "metodo_pago": "Transferencia",
   "estado": "En proceso",
   "canal": "Marketplace"
  },
  {
   "id_venta": 777,
   "id_cliente": 39,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-18 09:45:49",
   "total": 3274700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 778,
   "id_cliente": 38,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-10 12:48:52",
   "total": 2599800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 779,
   "id_cliente": 5,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-28 13:41:44",
   "total": 319800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 780,
   "id_cliente": 18,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-27 19:16:36",
   "total": 109900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 781,
   "id_cliente": 41,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-21 19:10:36",
   "total": 8719400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 782,
   "id_cliente": 24,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-10 17:00:16",
   "total": 1009600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 783,
   "id_cliente": 31,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-16 16:30:11",
   "total": 419900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 784,
   "id_cliente": 32,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-03 18:12:22",
   "total": 1110720.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 785,
   "id_cliente": 35,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-22 16:54:47",
   "total": 2199800.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 786,
   "id_cliente": 30,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-17 11:44:45",
   "total": 1099800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 787,
   "id_cliente": 16,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-06 08:13:14",
   "total": 199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 788,
   "id_cliente": 7,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-25 09:30:12",
   "total": 14559600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 789,
   "id_cliente": 17,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-08 20:29:00",
   "total": 1159300.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 790,
   "id_cliente": 20,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-13 18:35:32",
   "total": 169900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 791,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-20 20:27:43",
   "total": 7149700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 792,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-24 20:33:30",
   "total": 1099800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 793,
   "id_cliente": 31,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-13 10:20:33",
   "total": 239800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 794,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-27 12:27:36",
   "total": 3699400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 795,
   "id_cliente": 19,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-26 18:45:16",
   "total": 1089700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 796,
   "id_cliente": 47,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-21 13:46:30",
   "total": 290810.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 797,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-18 18:21:17",
   "total": 8093110.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 798,
   "id_cliente": 19,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-20 12:35:33",
   "total": 2179300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 799,
   "id_cliente": 17,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-28 11:43:45",
   "total": 731620.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 800,
   "id_cliente": 33,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-12 17:27:02",
   "total": 15269700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 801,
   "id_cliente": 30,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-12 09:36:59",
   "total": 3299700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 802,
   "id_cliente": 12,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-11 18:21:04",
   "total": 3199600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 803,
   "id_cliente": 50,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-26 18:42:12",
   "total": 1999900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 804,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-10 08:49:08",
   "total": 749900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 805,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-10 11:49:22",
   "total": 4919600.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 806,
   "id_cliente": 11,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-29 19:33:07",
   "total": 1017710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 807,
   "id_cliente": 27,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-08 08:24:51",
   "total": 7499900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 808,
   "id_cliente": 42,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-17 19:05:41",
   "total": 5939600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 809,
   "id_cliente": 14,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-13 08:38:51",
   "total": 1959600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 810,
   "id_cliente": 8,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-22 10:23:56",
   "total": 2999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 811,
   "id_cliente": 27,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-12 19:55:09",
   "total": 3999900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 812,
   "id_cliente": 31,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-27 14:04:07",
   "total": 1349820.0,
   "metodo_pago": "Daviplata",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 813,
   "id_cliente": 17,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-02 15:57:57",
   "total": 9089600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 814,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-30 18:05:47",
   "total": 319800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 815,
   "id_cliente": 18,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-30 16:33:36",
   "total": 7854150.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 816,
   "id_cliente": 1,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-03 10:25:20",
   "total": 3239200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 817,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-12 13:57:11",
   "total": 996410.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 818,
   "id_cliente": 8,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-01 15:53:07",
   "total": 3009600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 819,
   "id_cliente": 2,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-09 18:14:49",
   "total": 489900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 820,
   "id_cliente": 34,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-04 16:14:44",
   "total": 4219700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 821,
   "id_cliente": 18,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-07 14:54:12",
   "total": 3449400.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 822,
   "id_cliente": 9,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-21 08:48:26",
   "total": 42210820.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 823,
   "id_cliente": 44,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-11 11:28:09",
   "total": 7999800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 824,
   "id_cliente": 8,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-02 18:28:19",
   "total": 6799500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 825,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-05 11:33:06",
   "total": 4249600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 826,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-11 13:26:42",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 827,
   "id_cliente": 32,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-09 20:52:45",
   "total": 3999900.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 828,
   "id_cliente": 49,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-29 17:06:07",
   "total": 319600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 829,
   "id_cliente": 41,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-27 08:25:52",
   "total": 499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 830,
   "id_cliente": 17,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-11 19:29:54",
   "total": 2199800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 831,
   "id_cliente": 11,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-29 18:16:49",
   "total": 279300.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 832,
   "id_cliente": 7,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-01 13:53:19",
   "total": 219900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 833,
   "id_cliente": 24,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-05 20:28:57",
   "total": 399700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 834,
   "id_cliente": 6,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-09 19:04:12",
   "total": 3199400.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 835,
   "id_cliente": 3,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-25 13:14:28",
   "total": 899700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 836,
   "id_cliente": 40,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-07 12:15:01",
   "total": 6779600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 837,
   "id_cliente": 24,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-11 19:16:45",
   "total": 39900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 838,
   "id_cliente": 35,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-07 19:15:50",
   "total": 8919400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 839,
   "id_cliente": 4,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-30 15:17:36",
   "total": 21622820.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 840,
   "id_cliente": 26,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-04 19:48:08",
   "total": 419900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 841,
   "id_cliente": 21,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-14 16:43:37",
   "total": 15029600.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 842,
   "id_cliente": 12,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-06 17:49:48",
   "total": 15999600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 843,
   "id_cliente": 25,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-26 14:51:26",
   "total": 689600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 844,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-01 13:41:40",
   "total": 3769160.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 845,
   "id_cliente": 41,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-07 09:11:12",
   "total": 3809500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 846,
   "id_cliente": 20,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-18 20:07:51",
   "total": 3999900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 847,
   "id_cliente": 43,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-07 13:29:59",
   "total": 1299900.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 848,
   "id_cliente": 4,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-04 14:02:22",
   "total": 10989600.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 849,
   "id_cliente": 29,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-20 12:20:08",
   "total": 2989800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 850,
   "id_cliente": 50,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-08 20:49:18",
   "total": 999800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 851,
   "id_cliente": 4,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-17 18:20:47",
   "total": 5815950.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 852,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-25 15:13:36",
   "total": 159900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 853,
   "id_cliente": 15,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-27 10:24:52",
   "total": 2559700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 854,
   "id_cliente": 18,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-11 18:47:58",
   "total": 1099800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 855,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-02 19:25:02",
   "total": 29999700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 856,
   "id_cliente": 48,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-19 16:20:10",
   "total": 159900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 857,
   "id_cliente": 13,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-31 14:52:56",
   "total": 17809310.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 858,
   "id_cliente": 14,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-09 20:12:49",
   "total": 5644610.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 859,
   "id_cliente": 29,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-19 19:28:01",
   "total": 287640.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 860,
   "id_cliente": 35,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-26 09:26:33",
   "total": 7199730.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 861,
   "id_cliente": 15,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-11 20:36:07",
   "total": 2078900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 862,
   "id_cliente": 24,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-03 10:29:34",
   "total": 18378800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 863,
   "id_cliente": 29,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-15 14:29:46",
   "total": 4229500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 864,
   "id_cliente": 36,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-09 13:57:29",
   "total": 919500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 865,
   "id_cliente": 22,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-17 08:12:13",
   "total": 4819100.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 866,
   "id_cliente": 16,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-11 14:20:29",
   "total": 2155420.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 867,
   "id_cliente": 23,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-17 09:20:59",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 868,
   "id_cliente": 21,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-20 13:39:58",
   "total": 79900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 869,
   "id_cliente": 27,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-14 16:58:39",
   "total": 6499500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 870,
   "id_cliente": 3,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-10 15:06:48",
   "total": 2609000.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 871,
   "id_cliente": 24,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-26 13:05:56",
   "total": 7287240.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 872,
   "id_cliente": 17,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-18 10:23:54",
   "total": 1133730.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Marketplace"
  },
  {
   "id_venta": 873,
   "id_cliente": 22,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-04 12:28:27",
   "total": 3759600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 874,
   "id_cliente": 45,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-01 14:24:02",
   "total": 1027610.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 875,
   "id_cliente": 8,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-21 13:55:32",
   "total": 109900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 876,
   "id_cliente": 5,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-03 20:05:55",
   "total": 35199100.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 877,
   "id_cliente": 28,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-22 19:05:00",
   "total": 1999700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 878,
   "id_cliente": 38,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-01 12:46:43",
   "total": 4989400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 879,
   "id_cliente": 28,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-10 18:18:13",
   "total": 1491520.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 880,
   "id_cliente": 29,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-20 20:57:45",
   "total": 319600.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 881,
   "id_cliente": 49,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-03 13:31:19",
   "total": 3159800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 882,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-15 15:28:09",
   "total": 199900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 883,
   "id_cliente": 10,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-23 18:57:11",
   "total": 549900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 884,
   "id_cliente": 13,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-20 16:17:14",
   "total": 4713040.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 885,
   "id_cliente": 41,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-18 15:00:19",
   "total": 3349800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 886,
   "id_cliente": 5,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-05 13:36:30",
   "total": 1259700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 887,
   "id_cliente": 36,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-13 15:50:17",
   "total": 839800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 888,
   "id_cliente": 16,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-01 19:37:39",
   "total": 8219700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 889,
   "id_cliente": 29,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-05 19:17:04",
   "total": 14900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 890,
   "id_cliente": 40,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-13 08:20:22",
   "total": 2759500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 891,
   "id_cliente": 48,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-03 12:46:03",
   "total": 2039810.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 892,
   "id_cliente": 24,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-15 20:26:05",
   "total": 12999500.0,
   "metodo_pago": "Transferencia",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 893,
   "id_cliente": 19,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-23 19:38:29",
   "total": 419900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 894,
   "id_cliente": 2,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-23 19:24:35",
   "total": 3639600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 895,
   "id_cliente": 9,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-08 09:59:04",
   "total": 549500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 896,
   "id_cliente": 32,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-17 13:48:04",
   "total": 4079700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 897,
   "id_cliente": 42,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-09 11:15:03",
   "total": 839800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 898,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-08 16:20:20",
   "total": 229700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 899,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-24 13:32:57",
   "total": 619600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 900,
   "id_cliente": 19,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-09 14:07:41",
   "total": 1535710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 901,
   "id_cliente": 48,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-25 11:48:36",
   "total": 6969410.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 902,
   "id_cliente": 22,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-07 11:53:11",
   "total": 829700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 903,
   "id_cliente": 7,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-21 11:04:39",
   "total": 7169300.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 904,
   "id_cliente": 20,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-14 14:41:01",
   "total": 18139000.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 905,
   "id_cliente": 18,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-29 19:35:17",
   "total": 7499900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 906,
   "id_cliente": 30,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-13 15:27:53",
   "total": 476620.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 907,
   "id_cliente": 1,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-03 19:28:51",
   "total": 5020310.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 908,
   "id_cliente": 38,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-14 13:26:11",
   "total": 79800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 909,
   "id_cliente": 17,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-19 14:05:38",
   "total": 53139300.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 910,
   "id_cliente": 14,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-13 17:08:52",
   "total": 4749510.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 911,
   "id_cliente": 46,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-15 19:14:43",
   "total": 569700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 912,
   "id_cliente": 41,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-27 20:06:14",
   "total": 16342410.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 913,
   "id_cliente": 2,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-19 11:01:01",
   "total": 1099900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 914,
   "id_cliente": 45,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-03 18:25:00",
   "total": 1799730.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 915,
   "id_cliente": 45,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-24 13:01:16",
   "total": 59900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 916,
   "id_cliente": 3,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-26 15:01:24",
   "total": 2599800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 917,
   "id_cliente": 22,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-28 15:24:47",
   "total": 1219800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 918,
   "id_cliente": 33,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-23 20:01:59",
   "total": 299700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 919,
   "id_cliente": 11,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-17 15:18:54",
   "total": 7499900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 920,
   "id_cliente": 42,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-05 14:49:47",
   "total": 39900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 921,
   "id_cliente": 8,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-25 20:44:58",
   "total": 3899800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 922,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-28 13:40:34",
   "total": 9999800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 923,
   "id_cliente": 11,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-05 10:07:01",
   "total": 10129100.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 924,
   "id_cliente": 34,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-11 20:00:07",
   "total": 3899700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 925,
   "id_cliente": 7,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-21 15:30:13",
   "total": 18359050.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 926,
   "id_cliente": 27,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-15 11:40:48",
   "total": 3954600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 927,
   "id_cliente": 31,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-30 19:58:08",
   "total": 490710.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 928,
   "id_cliente": 10,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-25 19:57:49",
   "total": 1429400.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 929,
   "id_cliente": 44,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-27 17:44:35",
   "total": 881820.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 930,
   "id_cliente": 19,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-12 12:59:17",
   "total": 309700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 931,
   "id_cliente": 40,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-04 18:12:49",
   "total": 319600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 932,
   "id_cliente": 41,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-14 11:13:38",
   "total": 1799800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 933,
   "id_cliente": 5,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-29 10:16:38",
   "total": 15549700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 934,
   "id_cliente": 33,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-21 17:52:17",
   "total": 9349150.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 935,
   "id_cliente": 14,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-28 19:43:27",
   "total": 3799800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 936,
   "id_cliente": 49,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-02 17:38:36",
   "total": 499900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 937,
   "id_cliente": 2,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-10 11:34:39",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 938,
   "id_cliente": 12,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-14 15:39:10",
   "total": 1189700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 939,
   "id_cliente": 25,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-25 15:09:47",
   "total": 2309500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 940,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-23 19:43:24",
   "total": 479700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 941,
   "id_cliente": 37,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-01 08:43:59",
   "total": 199900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 942,
   "id_cliente": 6,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-06 15:58:27",
   "total": 10997520.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 943,
   "id_cliente": 34,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-22 08:16:05",
   "total": 3299900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 944,
   "id_cliente": 6,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-14 09:14:55",
   "total": 3959310.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 945,
   "id_cliente": 50,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-07-11 10:34:07",
   "total": 7899700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 946,
   "id_cliente": 11,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-09 08:25:08",
   "total": 419700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 947,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-06 10:40:38",
   "total": 459600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 948,
   "id_cliente": 39,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-08-31 18:33:22",
   "total": 2979700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 949,
   "id_cliente": 20,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-17 14:24:24",
   "total": 29800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 950,
   "id_cliente": 9,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-02 20:48:47",
   "total": 3749200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 951,
   "id_cliente": 23,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-29 12:23:03",
   "total": 159900.0,
   "metodo_pago": "Nequi",
   "estado": "Pendiente",
   "canal": "Marketplace"
  },
  {
   "id_venta": 952,
   "id_cliente": 31,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-03 08:59:55",
   "total": 3999900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 953,
   "id_cliente": 34,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-10 16:13:40",
   "total": 2129810.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 954,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-24 20:31:27",
   "total": 2439700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 955,
   "id_cliente": 13,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-09 10:48:58",
   "total": 8799600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 956,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-24 20:52:56",
   "total": 6749910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 957,
   "id_cliente": 30,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-04 20:04:14",
   "total": 2899700.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 958,
   "id_cliente": 48,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-28 16:35:56",
   "total": 2219400.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 959,
   "id_cliente": 47,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-12 16:19:31",
   "total": 1999900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 960,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-29 11:29:57",
   "total": 1199700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 961,
   "id_cliente": 4,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-20 09:49:20",
   "total": 8359200.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 962,
   "id_cliente": 7,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-04 14:54:05",
   "total": 5059700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 963,
   "id_cliente": 45,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-06-05 13:43:43",
   "total": 3999900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 964,
   "id_cliente": 13,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-14 17:00:52",
   "total": 319800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 965,
   "id_cliente": 30,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-07 12:08:04",
   "total": 479800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 966,
   "id_cliente": 33,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-02 20:28:22",
   "total": 1759700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 967,
   "id_cliente": 9,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-03 10:06:28",
   "total": 2599800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 968,
   "id_cliente": 36,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-04 18:42:42",
   "total": 9999900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 969,
   "id_cliente": 12,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-14 20:16:24",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 970,
   "id_cliente": 28,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-25 13:47:45",
   "total": 39999600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 971,
   "id_cliente": 9,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-05 13:09:02",
   "total": 3299900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 972,
   "id_cliente": 40,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-12 13:45:21",
   "total": 8889100.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 973,
   "id_cliente": 36,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-14 15:46:37",
   "total": 89900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 974,
   "id_cliente": 27,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-20 15:53:56",
   "total": 499900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 975,
   "id_cliente": 38,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-17 11:42:57",
   "total": 989910.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 976,
   "id_cliente": 35,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-16 20:51:17",
   "total": 1024600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 977,
   "id_cliente": 22,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-03 14:35:46",
   "total": 219900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 978,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-29 10:59:47",
   "total": 329900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 979,
   "id_cliente": 20,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-28 20:59:18",
   "total": 12814200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 980,
   "id_cliente": 18,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-04 15:42:39",
   "total": 2383610.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 981,
   "id_cliente": 45,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-10 13:10:33",
   "total": 439800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 982,
   "id_cliente": 13,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-12 14:13:10",
   "total": 2103900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 983,
   "id_cliente": 21,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-17 19:53:00",
   "total": 7299400.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 984,
   "id_cliente": 3,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-30 09:39:51",
   "total": 3999900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 985,
   "id_cliente": 25,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-08 19:16:52",
   "total": 39307510.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 986,
   "id_cliente": 21,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-28 12:49:21",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 987,
   "id_cliente": 36,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-19 09:51:45",
   "total": 9559500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 988,
   "id_cliente": 7,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-15 09:37:00",
   "total": 9999900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 989,
   "id_cliente": 12,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-06 09:21:10",
   "total": 10309700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 990,
   "id_cliente": 14,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-21 11:03:27",
   "total": 1589600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 991,
   "id_cliente": 42,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-06-04 19:26:16",
   "total": 2839710.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 992,
   "id_cliente": 5,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-06 19:02:46",
   "total": 1189700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 993,
   "id_cliente": 47,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-25 15:09:09",
   "total": 1369600.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 994,
   "id_cliente": 18,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-20 11:31:31",
   "total": 6999800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 995,
   "id_cliente": 19,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-25 14:07:56",
   "total": 539800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 996,
   "id_cliente": 31,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-24 19:55:17",
   "total": 14900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 997,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-29 16:32:41",
   "total": 329900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 998,
   "id_cliente": 16,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-08-13 17:56:06",
   "total": 7789500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 999,
   "id_cliente": 7,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-04 15:12:11",
   "total": 1099800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1000,
   "id_cliente": 7,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-05 17:36:22",
   "total": 499900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1001,
   "id_cliente": 28,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-17 13:31:14",
   "total": 3099900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1002,
   "id_cliente": 29,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-22 09:43:35",
   "total": 6599700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1003,
   "id_cliente": 29,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-14 18:37:56",
   "total": 2199800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1004,
   "id_cliente": 31,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-12 20:15:02",
   "total": 379800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1005,
   "id_cliente": 33,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-17 13:06:05",
   "total": 99800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1006,
   "id_cliente": 41,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-15 08:47:06",
   "total": 6199800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1007,
   "id_cliente": 30,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-26 11:08:18",
   "total": 159900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1008,
   "id_cliente": 5,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-07-19 14:09:44",
   "total": 129800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1009,
   "id_cliente": 18,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-31 19:52:10",
   "total": 2299400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 1010,
   "id_cliente": 14,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-14 13:16:38",
   "total": 3999600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1011,
   "id_cliente": 36,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-30 16:54:07",
   "total": 7289700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1012,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-22 11:34:35",
   "total": 6399800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1013,
   "id_cliente": 34,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-29 19:40:05",
   "total": 319800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1014,
   "id_cliente": 50,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-11 08:48:00",
   "total": 15377610.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1015,
   "id_cliente": 35,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-29 15:50:57",
   "total": 9999500.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 1016,
   "id_cliente": 33,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-23 09:50:58",
   "total": 1279700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1017,
   "id_cliente": 3,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-16 16:39:50",
   "total": 749900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1018,
   "id_cliente": 24,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-05 18:21:05",
   "total": 3999800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1019,
   "id_cliente": 11,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-25 08:23:19",
   "total": 1589700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1020,
   "id_cliente": 50,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-08-02 08:49:39",
   "total": 12899100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1021,
   "id_cliente": 16,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-02 15:56:59",
   "total": 189900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1022,
   "id_cliente": 44,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-09 19:25:39",
   "total": 20309500.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1023,
   "id_cliente": 6,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-20 12:49:16",
   "total": 10649400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1024,
   "id_cliente": 27,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-09 15:24:19",
   "total": 2814800.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 1025,
   "id_cliente": 9,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-11 12:21:46",
   "total": 287820.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1026,
   "id_cliente": 14,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-07-17 11:13:58",
   "total": 2339500.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1027,
   "id_cliente": 34,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-28 19:38:29",
   "total": 1849800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1028,
   "id_cliente": 27,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-15 11:02:56",
   "total": 0.0,
   "metodo_pago": "Efectivo",
   "estado": "Cancelada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1029,
   "id_cliente": 49,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-10-07 20:32:31",
   "total": 1329580.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 1030,
   "id_cliente": 39,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-06-01 16:08:53",
   "total": 3319100.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1031,
   "id_cliente": 23,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-10-23 13:39:50",
   "total": 704700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1032,
   "id_cliente": 11,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-10 20:26:12",
   "total": 1099900.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1033,
   "id_cliente": 47,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-21 08:44:47",
   "total": 219800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1034,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-07-29 11:31:59",
   "total": 12899230.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1035,
   "id_cliente": 39,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-25 13:24:25",
   "total": 8582610.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1036,
   "id_cliente": 7,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-08-22 10:27:36",
   "total": 3899800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1037,
   "id_cliente": 36,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-05-14 09:15:19",
   "total": 1299900.0,
   "metodo_pago": "Transferencia",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1038,
   "id_cliente": 9,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-21 19:57:33",
   "total": 7829700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1039,
   "id_cliente": 19,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-29 19:04:51",
   "total": 2699700.0,
   "metodo_pago": "Efectivo",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1040,
   "id_cliente": 25,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-11 17:36:51",
   "total": 1289700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1041,
   "id_cliente": 19,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-24 13:36:06",
   "total": 11149600.0,
   "metodo_pago": "Transferencia",
   "estado": "Pendiente",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1042,
   "id_cliente": 45,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-15 08:26:39",
   "total": 49900.0,
   "metodo_pago": "Daviplata",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1043,
   "id_cliente": 14,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-15 15:11:47",
   "total": 1499600.0,
   "metodo_pago": "Efectivo",
   "estado": "En proceso",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1044,
   "id_cliente": 36,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-14 10:42:57",
   "total": 12166310.0,
   "metodo_pago": "Transferencia",
   "estado": "En proceso",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1045,
   "id_cliente": 6,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-20 14:42:17",
   "total": 6809320.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1046,
   "id_cliente": 50,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-03 12:53:12",
   "total": 1249320.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1047,
   "id_cliente": 26,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-21 16:27:38",
   "total": 14769520.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1048,
   "id_cliente": 40,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-20 14:33:03",
   "total": 8559300.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1049,
   "id_cliente": 41,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-10-09 19:23:14",
   "total": 30039600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1050,
   "id_cliente": 9,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-08-17 18:08:38",
   "total": 5099200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1051,
   "id_cliente": 17,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-10-05 09:49:49",
   "total": 549900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1052,
   "id_cliente": 23,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-05-26 10:59:20",
   "total": 6099600.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1053,
   "id_cliente": 8,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-28 10:00:24",
   "total": 3989700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1054,
   "id_cliente": 47,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-09-18 12:37:03",
   "total": 3864450.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1055,
   "id_cliente": 17,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-07-03 15:13:43",
   "total": 1129500.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1056,
   "id_cliente": 17,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-19 09:40:12",
   "total": 359700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1057,
   "id_cliente": 12,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-17 09:54:32",
   "total": 3069800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1058,
   "id_cliente": 45,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-08-15 09:29:30",
   "total": 4040030.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1059,
   "id_cliente": 11,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-09 09:42:53",
   "total": 79800.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1060,
   "id_cliente": 29,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-07 20:21:34",
   "total": 439800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1061,
   "id_cliente": 49,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-09-25 17:25:29",
   "total": 3799800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1062,
   "id_cliente": 3,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-20 10:08:57",
   "total": 0.0,
   "metodo_pago": "Transferencia",
   "estado": "Cancelada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1063,
   "id_cliente": 28,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-01 18:53:34",
   "total": 5199210.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1064,
   "id_cliente": 6,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-05-13 19:41:28",
   "total": 1449800.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1065,
   "id_cliente": 5,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-27 12:24:49",
   "total": 409800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1066,
   "id_cliente": 9,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-09-08 19:54:09",
   "total": 219900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "WhatsApp"
  },
  {
   "id_venta": 1067,
   "id_cliente": 44,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-05-04 14:41:11",
   "total": 429600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1068,
   "id_cliente": 48,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-14 16:11:49",
   "total": 2199700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1069,
   "id_cliente": 35,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-06-20 18:08:43",
   "total": 5439400.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1070,
   "id_cliente": 37,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-18 13:24:10",
   "total": 979800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1071,
   "id_cliente": 46,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-05-28 16:06:35",
   "total": 379700.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1072,
   "id_cliente": 13,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-07-16 12:14:00",
   "total": 8099600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1073,
   "id_cliente": 16,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-05-14 19:21:37",
   "total": 3339700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1074,
   "id_cliente": 14,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-06-28 13:39:56",
   "total": 329900.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1075,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-08 17:17:54",
   "total": 7997610.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1076,
   "id_cliente": 9,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-06-06 08:17:23",
   "total": 29999700.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1077,
   "id_cliente": 50,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-23 20:58:51",
   "total": 0.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Cancelada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1078,
   "id_cliente": 49,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-30 16:26:50",
   "total": 119900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1079,
   "id_cliente": 22,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-22 12:34:40",
   "total": 5519600.0,
   "metodo_pago": "Nequi",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1080,
   "id_cliente": 1,
   "id_vendedor": 1,
   "id_sucursal": 1,
   "fecha": "2026-07-28 08:08:59",
   "total": 593730.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1081,
   "id_cliente": 8,
   "id_vendedor": 6,
   "id_sucursal": 3,
   "fecha": "2026-07-03 10:41:56",
   "total": 3099900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1082,
   "id_cliente": 44,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-20 16:47:11",
   "total": 939700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1083,
   "id_cliente": 41,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-10-27 11:27:28",
   "total": 13940840.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1084,
   "id_cliente": 7,
   "id_vendedor": 3,
   "id_sucursal": 3,
   "fecha": "2026-06-28 10:45:34",
   "total": 219900.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1085,
   "id_cliente": 1,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-05-27 08:24:47",
   "total": 71910.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1086,
   "id_cliente": 34,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-15 20:30:25",
   "total": 1619800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1087,
   "id_cliente": 10,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-06-07 17:02:20",
   "total": 409800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1088,
   "id_cliente": 12,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-24 09:41:30",
   "total": 1329620.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1089,
   "id_cliente": 11,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-09-26 11:47:26",
   "total": 329800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1090,
   "id_cliente": 35,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-10-18 11:50:36",
   "total": 319800.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Pendiente",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1091,
   "id_cliente": 26,
   "id_vendedor": 5,
   "id_sucursal": 2,
   "fecha": "2026-09-07 11:10:51",
   "total": 2724200.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1092,
   "id_cliente": 22,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-24 09:10:03",
   "total": 8290210.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1093,
   "id_cliente": 24,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-10-23 20:06:08",
   "total": 9299700.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1094,
   "id_cliente": 44,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-09-22 15:38:51",
   "total": 1499800.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1095,
   "id_cliente": 12,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-08-07 18:32:22",
   "total": 6264600.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1096,
   "id_cliente": 11,
   "id_vendedor": 4,
   "id_sucursal": 1,
   "fecha": "2026-09-27 15:04:22",
   "total": 14900.0,
   "metodo_pago": "Transferencia",
   "estado": "Completada",
   "canal": "Marketplace"
  },
  {
   "id_venta": 1097,
   "id_cliente": 2,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-10-01 19:22:42",
   "total": 6499600.0,
   "metodo_pago": "Tarjeta Débito",
   "estado": "Completada",
   "canal": "Tienda web"
  },
  {
   "id_venta": 1098,
   "id_cliente": 10,
   "id_vendedor": 7,
   "id_sucursal": 1,
   "fecha": "2026-09-08 09:38:07",
   "total": 14399700.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1099,
   "id_cliente": 4,
   "id_vendedor": 2,
   "id_sucursal": 2,
   "fecha": "2026-08-29 20:42:08",
   "total": 39900.0,
   "metodo_pago": "Efectivo",
   "estado": "Completada",
   "canal": "Tienda física"
  },
  {
   "id_venta": 1100,
   "id_cliente": 3,
   "id_vendedor": 8,
   "id_sucursal": 2,
   "fecha": "2026-05-14 09:39:46",
   "total": 3439720.0,
   "metodo_pago": "Tarjeta Crédito",
   "estado": "Completada",
   "canal": "Tienda web"
  }
 ],
 "detalle_ventas": [
  {
   "id_detalle": 1,
   "id_venta": 2,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2,
   "id_venta": 2,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 3,
   "id_venta": 2,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 4,
   "id_venta": 3,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 5,
   "id_venta": 3,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 6,
   "id_venta": 4,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 7,
   "id_venta": 4,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 8,
   "id_venta": 4,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 9,
   "id_venta": 5,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 10,
   "id_venta": 6,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 11,
   "id_venta": 6,
   "id_producto": 45,
   "cantidad": 4,
   "precio_unitario": 59900.0,
   "subtotal": 239600.0
  },
  {
   "id_detalle": 12,
   "id_venta": 6,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 13,
   "id_venta": 6,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 14,
   "id_venta": 7,
   "id_producto": 47,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 15,
   "id_venta": 7,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 16,
   "id_venta": 7,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 17,
   "id_venta": 8,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 18,
   "id_venta": 9,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 19,
   "id_venta": 10,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 20,
   "id_venta": 10,
   "id_producto": 45,
   "cantidad": 4,
   "precio_unitario": 59900.0,
   "subtotal": 239600.0
  },
  {
   "id_detalle": 21,
   "id_venta": 10,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 22,
   "id_venta": 10,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 23,
   "id_venta": 11,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 24,
   "id_venta": 11,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 25,
   "id_venta": 11,
   "id_producto": 45,
   "cantidad": 5,
   "precio_unitario": 59900.0,
   "subtotal": 299500.0
  },
  {
   "id_detalle": 26,
   "id_venta": 12,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 27,
   "id_venta": 12,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 28,
   "id_venta": 12,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 29,
   "id_venta": 13,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 30,
   "id_venta": 14,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 31,
   "id_venta": 14,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 32,
   "id_venta": 14,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 33,
   "id_venta": 15,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 34,
   "id_venta": 15,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 35,
   "id_venta": 16,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 36,
   "id_venta": 17,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 37,
   "id_venta": 17,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 1979910.0,
   "subtotal": 1979910.0
  },
  {
   "id_detalle": 38,
   "id_venta": 18,
   "id_producto": 22,
   "cantidad": 4,
   "precio_unitario": 499900.0,
   "subtotal": 1999600.0
  },
  {
   "id_detalle": 39,
   "id_venta": 18,
   "id_producto": 12,
   "cantidad": 3,
   "precio_unitario": 3299900.0,
   "subtotal": 9899700.0
  },
  {
   "id_detalle": 40,
   "id_venta": 19,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 41,
   "id_venta": 20,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 42,
   "id_venta": 20,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 43,
   "id_venta": 20,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 44,
   "id_venta": 20,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 45,
   "id_venta": 20,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 46,
   "id_venta": 21,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 47,
   "id_venta": 21,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 48,
   "id_venta": 21,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 296910.0,
   "subtotal": 593820.0
  },
  {
   "id_detalle": 49,
   "id_venta": 21,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 50,
   "id_venta": 22,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 51,
   "id_venta": 22,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 52,
   "id_venta": 23,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 53,
   "id_venta": 24,
   "id_producto": 7,
   "cantidad": 3,
   "precio_unitario": 3999900.0,
   "subtotal": 11999700.0
  },
  {
   "id_detalle": 54,
   "id_venta": 25,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 35910.0,
   "subtotal": 35910.0
  },
  {
   "id_detalle": 55,
   "id_venta": 25,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 56,
   "id_venta": 25,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 57,
   "id_venta": 25,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 58,
   "id_venta": 25,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 59,
   "id_venta": 26,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 60,
   "id_venta": 26,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 61,
   "id_venta": 27,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 62,
   "id_venta": 27,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 63,
   "id_venta": 28,
   "id_producto": 43,
   "cantidad": 3,
   "precio_unitario": 329900.0,
   "subtotal": 989700.0
  },
  {
   "id_detalle": 64,
   "id_venta": 28,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 65,
   "id_venta": 29,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 66,
   "id_venta": 30,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 67,
   "id_venta": 30,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 68,
   "id_venta": 31,
   "id_producto": 44,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 69,
   "id_venta": 32,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 70,
   "id_venta": 32,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 71,
   "id_venta": 33,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 72,
   "id_venta": 33,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 73,
   "id_venta": 34,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 74,
   "id_venta": 35,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 75,
   "id_venta": 35,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 76,
   "id_venta": 36,
   "id_producto": 43,
   "cantidad": 3,
   "precio_unitario": 329900.0,
   "subtotal": 989700.0
  },
  {
   "id_detalle": 77,
   "id_venta": 36,
   "id_producto": 26,
   "cantidad": 5,
   "precio_unitario": 39900.0,
   "subtotal": 199500.0
  },
  {
   "id_detalle": 78,
   "id_venta": 36,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 79,
   "id_venta": 36,
   "id_producto": 1,
   "cantidad": 3,
   "precio_unitario": 2199900.0,
   "subtotal": 6599700.0
  },
  {
   "id_detalle": 80,
   "id_venta": 36,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 81,
   "id_venta": 37,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 82,
   "id_venta": 38,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 83,
   "id_venta": 38,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 84,
   "id_venta": 40,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 85,
   "id_venta": 41,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 86,
   "id_venta": 41,
   "id_producto": 40,
   "cantidad": 3,
   "precio_unitario": 1899900.0,
   "subtotal": 5699700.0
  },
  {
   "id_detalle": 87,
   "id_venta": 41,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 88,
   "id_venta": 41,
   "id_producto": 42,
   "cantidad": 4,
   "precio_unitario": 219900.0,
   "subtotal": 879600.0
  },
  {
   "id_detalle": 89,
   "id_venta": 42,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 90,
   "id_venta": 42,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 80910.0,
   "subtotal": 80910.0
  },
  {
   "id_detalle": 91,
   "id_venta": 42,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 92,
   "id_venta": 43,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 93,
   "id_venta": 43,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 94,
   "id_venta": 43,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 95,
   "id_venta": 43,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 96,
   "id_venta": 43,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 97,
   "id_venta": 44,
   "id_producto": 39,
   "cantidad": 3,
   "precio_unitario": 749900.0,
   "subtotal": 2249700.0
  },
  {
   "id_detalle": 98,
   "id_venta": 44,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 99,
   "id_venta": 44,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 100,
   "id_venta": 45,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 101,
   "id_venta": 45,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 102,
   "id_venta": 47,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 103,
   "id_venta": 48,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 104,
   "id_venta": 48,
   "id_producto": 45,
   "cantidad": 3,
   "precio_unitario": 59900.0,
   "subtotal": 179700.0
  },
  {
   "id_detalle": 105,
   "id_venta": 49,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 98910.0,
   "subtotal": 296730.0
  },
  {
   "id_detalle": 106,
   "id_venta": 49,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1799910.0,
   "subtotal": 3599820.0
  },
  {
   "id_detalle": 107,
   "id_venta": 49,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 108,
   "id_venta": 50,
   "id_producto": 47,
   "cantidad": 4,
   "precio_unitario": 159900.0,
   "subtotal": 639600.0
  },
  {
   "id_detalle": 109,
   "id_venta": 50,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 110,
   "id_venta": 51,
   "id_producto": 28,
   "cantidad": 5,
   "precio_unitario": 329900.0,
   "subtotal": 1649500.0
  },
  {
   "id_detalle": 111,
   "id_venta": 51,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 112,
   "id_venta": 52,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 113,
   "id_venta": 53,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 114,
   "id_venta": 53,
   "id_producto": 24,
   "cantidad": 4,
   "precio_unitario": 109900.0,
   "subtotal": 439600.0
  },
  {
   "id_detalle": 115,
   "id_venta": 54,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 116,
   "id_venta": 54,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 117,
   "id_venta": 55,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 118,
   "id_venta": 56,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 119,
   "id_venta": 56,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 44910.0,
   "subtotal": 44910.0
  },
  {
   "id_detalle": 120,
   "id_venta": 57,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 121,
   "id_venta": 58,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 122,
   "id_venta": 58,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 123,
   "id_venta": 58,
   "id_producto": 15,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 124,
   "id_venta": 58,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 125,
   "id_venta": 59,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 126,
   "id_venta": 60,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 127,
   "id_venta": 61,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 128,
   "id_venta": 62,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 129,
   "id_venta": 63,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 130,
   "id_venta": 63,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 131,
   "id_venta": 64,
   "id_producto": 47,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 132,
   "id_venta": 65,
   "id_producto": 9,
   "cantidad": 4,
   "precio_unitario": 2599900.0,
   "subtotal": 10399600.0
  },
  {
   "id_detalle": 133,
   "id_venta": 65,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 134,
   "id_venta": 65,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 135,
   "id_venta": 66,
   "id_producto": 22,
   "cantidad": 5,
   "precio_unitario": 499900.0,
   "subtotal": 2499500.0
  },
  {
   "id_detalle": 136,
   "id_venta": 66,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 137,
   "id_venta": 66,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 138,
   "id_venta": 66,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 139,
   "id_venta": 66,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 140,
   "id_venta": 67,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 141,
   "id_venta": 67,
   "id_producto": 29,
   "cantidad": 4,
   "precio_unitario": 1099900.0,
   "subtotal": 4399600.0
  },
  {
   "id_detalle": 142,
   "id_venta": 67,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 143,
   "id_venta": 67,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 144,
   "id_venta": 68,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 145,
   "id_venta": 68,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 146,
   "id_venta": 69,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 147,
   "id_venta": 69,
   "id_producto": 28,
   "cantidad": 4,
   "precio_unitario": 329900.0,
   "subtotal": 1319600.0
  },
  {
   "id_detalle": 148,
   "id_venta": 69,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 149,
   "id_venta": 69,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 150,
   "id_venta": 70,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 151,
   "id_venta": 70,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2339910.0,
   "subtotal": 2339910.0
  },
  {
   "id_detalle": 152,
   "id_venta": 70,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 153,
   "id_venta": 71,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 154,
   "id_venta": 72,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 155,
   "id_venta": 72,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 156,
   "id_venta": 73,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 157,
   "id_venta": 73,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 158,
   "id_venta": 73,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 159,
   "id_venta": 73,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 160,
   "id_venta": 73,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 161,
   "id_venta": 74,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 162,
   "id_venta": 74,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 163,
   "id_venta": 75,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 164,
   "id_venta": 75,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 165,
   "id_venta": 75,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 166,
   "id_venta": 76,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 167,
   "id_venta": 76,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 168,
   "id_venta": 77,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 169,
   "id_venta": 77,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 170,
   "id_venta": 78,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 171,
   "id_venta": 79,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 172,
   "id_venta": 79,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 173,
   "id_venta": 79,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 174,
   "id_venta": 80,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 175,
   "id_venta": 80,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 176,
   "id_venta": 80,
   "id_producto": 8,
   "cantidad": 5,
   "precio_unitario": 4799900.0,
   "subtotal": 23999500.0
  },
  {
   "id_detalle": 177,
   "id_venta": 81,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 178,
   "id_venta": 81,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 179,
   "id_venta": 81,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 180,
   "id_venta": 81,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 181,
   "id_venta": 82,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 13410.0,
   "subtotal": 26820.0
  },
  {
   "id_detalle": 182,
   "id_venta": 82,
   "id_producto": 27,
   "cantidad": 5,
   "precio_unitario": 89900.0,
   "subtotal": 449500.0
  },
  {
   "id_detalle": 183,
   "id_venta": 83,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 184,
   "id_venta": 84,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 185,
   "id_venta": 84,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 186,
   "id_venta": 84,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2249910.0,
   "subtotal": 4499820.0
  },
  {
   "id_detalle": 187,
   "id_venta": 84,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 188,
   "id_venta": 85,
   "id_producto": 3,
   "cantidad": 4,
   "precio_unitario": 3099900.0,
   "subtotal": 12399600.0
  },
  {
   "id_detalle": 189,
   "id_venta": 86,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 190,
   "id_venta": 86,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 191,
   "id_venta": 87,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 192,
   "id_venta": 88,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 193,
   "id_venta": 89,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 194,
   "id_venta": 90,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 195,
   "id_venta": 91,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 196,
   "id_venta": 91,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 197,
   "id_venta": 91,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 198,
   "id_venta": 92,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 199,
   "id_venta": 92,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 200,
   "id_venta": 92,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 201,
   "id_venta": 92,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 202,
   "id_venta": 92,
   "id_producto": 13,
   "cantidad": 3,
   "precio_unitario": 549900.0,
   "subtotal": 1649700.0
  },
  {
   "id_detalle": 203,
   "id_venta": 93,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 204,
   "id_venta": 93,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 205,
   "id_venta": 94,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 206,
   "id_venta": 94,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 207,
   "id_venta": 94,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 208,
   "id_venta": 94,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 143910.0,
   "subtotal": 287820.0
  },
  {
   "id_detalle": 209,
   "id_venta": 94,
   "id_producto": 4,
   "cantidad": 4,
   "precio_unitario": 3499900.0,
   "subtotal": 13999600.0
  },
  {
   "id_detalle": 210,
   "id_venta": 95,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 211,
   "id_venta": 95,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 212,
   "id_venta": 95,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 213,
   "id_venta": 95,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 214,
   "id_venta": 96,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 215,
   "id_venta": 96,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 216,
   "id_venta": 97,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 217,
   "id_venta": 97,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 218,
   "id_venta": 97,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 219,
   "id_venta": 97,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 220,
   "id_venta": 98,
   "id_producto": 43,
   "cantidad": 3,
   "precio_unitario": 329900.0,
   "subtotal": 989700.0
  },
  {
   "id_detalle": 221,
   "id_venta": 99,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 222,
   "id_venta": 99,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 223,
   "id_venta": 100,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 224,
   "id_venta": 100,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 225,
   "id_venta": 100,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 80910.0,
   "subtotal": 80910.0
  },
  {
   "id_detalle": 226,
   "id_venta": 100,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 227,
   "id_venta": 101,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 228,
   "id_venta": 102,
   "id_producto": 41,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 229,
   "id_venta": 103,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 230,
   "id_venta": 103,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 231,
   "id_venta": 104,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 232,
   "id_venta": 104,
   "id_producto": 50,
   "cantidad": 4,
   "precio_unitario": 14900.0,
   "subtotal": 59600.0
  },
  {
   "id_detalle": 233,
   "id_venta": 104,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 234,
   "id_venta": 105,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 235,
   "id_venta": 105,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 236,
   "id_venta": 106,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 237,
   "id_venta": 106,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 238,
   "id_venta": 106,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 239,
   "id_venta": 106,
   "id_producto": 10,
   "cantidad": 3,
   "precio_unitario": 1999900.0,
   "subtotal": 5999700.0
  },
  {
   "id_detalle": 240,
   "id_venta": 107,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 241,
   "id_venta": 108,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 242,
   "id_venta": 108,
   "id_producto": 3,
   "cantidad": 5,
   "precio_unitario": 3099900.0,
   "subtotal": 15499500.0
  },
  {
   "id_detalle": 243,
   "id_venta": 108,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 244,
   "id_venta": 108,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 245,
   "id_venta": 108,
   "id_producto": 12,
   "cantidad": 3,
   "precio_unitario": 3299900.0,
   "subtotal": 9899700.0
  },
  {
   "id_detalle": 246,
   "id_venta": 109,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 247,
   "id_venta": 109,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 248,
   "id_venta": 109,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 249,
   "id_venta": 110,
   "id_producto": 27,
   "cantidad": 4,
   "precio_unitario": 89900.0,
   "subtotal": 359600.0
  },
  {
   "id_detalle": 250,
   "id_venta": 110,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1709910.0,
   "subtotal": 1709910.0
  },
  {
   "id_detalle": 251,
   "id_venta": 110,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 252,
   "id_venta": 111,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 253,
   "id_venta": 111,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 254,
   "id_venta": 111,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 255,
   "id_venta": 111,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 256,
   "id_venta": 112,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 257,
   "id_venta": 112,
   "id_producto": 44,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 258,
   "id_venta": 112,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 259,
   "id_venta": 112,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 260,
   "id_venta": 113,
   "id_producto": 27,
   "cantidad": 4,
   "precio_unitario": 89900.0,
   "subtotal": 359600.0
  },
  {
   "id_detalle": 261,
   "id_venta": 114,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 262,
   "id_venta": 114,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3149910.0,
   "subtotal": 3149910.0
  },
  {
   "id_detalle": 263,
   "id_venta": 114,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 264,
   "id_venta": 115,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 265,
   "id_venta": 116,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 266,
   "id_venta": 117,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 267,
   "id_venta": 117,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 268,
   "id_venta": 117,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 269,
   "id_venta": 118,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 270,
   "id_venta": 118,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 271,
   "id_venta": 119,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 272,
   "id_venta": 119,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 273,
   "id_venta": 120,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 274,
   "id_venta": 120,
   "id_producto": 40,
   "cantidad": 3,
   "precio_unitario": 1899900.0,
   "subtotal": 5699700.0
  },
  {
   "id_detalle": 275,
   "id_venta": 121,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 276,
   "id_venta": 122,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 277,
   "id_venta": 122,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 278,
   "id_venta": 123,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 1979910.0,
   "subtotal": 3959820.0
  },
  {
   "id_detalle": 279,
   "id_venta": 124,
   "id_producto": 18,
   "cantidad": 3,
   "precio_unitario": 189900.0,
   "subtotal": 569700.0
  },
  {
   "id_detalle": 280,
   "id_venta": 124,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 281,
   "id_venta": 125,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 282,
   "id_venta": 125,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 283,
   "id_venta": 125,
   "id_producto": 20,
   "cantidad": 3,
   "precio_unitario": 129900.0,
   "subtotal": 389700.0
  },
  {
   "id_detalle": 284,
   "id_venta": 126,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 285,
   "id_venta": 127,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 286,
   "id_venta": 127,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 197910.0,
   "subtotal": 197910.0
  },
  {
   "id_detalle": 287,
   "id_venta": 127,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 288,
   "id_venta": 128,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 289,
   "id_venta": 128,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 290,
   "id_venta": 129,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 291,
   "id_venta": 129,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 292,
   "id_venta": 129,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 293,
   "id_venta": 130,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 294,
   "id_venta": 131,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 295,
   "id_venta": 131,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 296,
   "id_venta": 131,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 297,
   "id_venta": 132,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 298,
   "id_venta": 133,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 299,
   "id_venta": 133,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 300,
   "id_venta": 134,
   "id_producto": 31,
   "cantidad": 3,
   "precio_unitario": 899900.0,
   "subtotal": 2699700.0
  },
  {
   "id_detalle": 301,
   "id_venta": 134,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 449910.0,
   "subtotal": 449910.0
  },
  {
   "id_detalle": 302,
   "id_venta": 134,
   "id_producto": 26,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 303,
   "id_venta": 134,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 304,
   "id_venta": 134,
   "id_producto": 33,
   "cantidad": 3,
   "precio_unitario": 169900.0,
   "subtotal": 509700.0
  },
  {
   "id_detalle": 305,
   "id_venta": 135,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 306,
   "id_venta": 135,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 307,
   "id_venta": 135,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 308,
   "id_venta": 135,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 309,
   "id_venta": 135,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 310,
   "id_venta": 136,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 311,
   "id_venta": 137,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 312,
   "id_venta": 138,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 313,
   "id_venta": 138,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 314,
   "id_venta": 138,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 315,
   "id_venta": 139,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 316,
   "id_venta": 140,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 317,
   "id_venta": 140,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 318,
   "id_venta": 141,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 319,
   "id_venta": 141,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 320,
   "id_venta": 142,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 321,
   "id_venta": 142,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 322,
   "id_venta": 142,
   "id_producto": 9,
   "cantidad": 2,
   "precio_unitario": 2599900.0,
   "subtotal": 5199800.0
  },
  {
   "id_detalle": 323,
   "id_venta": 142,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 324,
   "id_venta": 143,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 325,
   "id_venta": 144,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 326,
   "id_venta": 144,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 327,
   "id_venta": 145,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 328,
   "id_venta": 145,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 329,
   "id_venta": 145,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 330,
   "id_venta": 145,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 331,
   "id_venta": 145,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 332,
   "id_venta": 146,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2599900.0,
   "subtotal": 7799700.0
  },
  {
   "id_detalle": 333,
   "id_venta": 146,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 334,
   "id_venta": 146,
   "id_producto": 27,
   "cantidad": 3,
   "precio_unitario": 89900.0,
   "subtotal": 269700.0
  },
  {
   "id_detalle": 335,
   "id_venta": 147,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 336,
   "id_venta": 147,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 337,
   "id_venta": 148,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 338,
   "id_venta": 148,
   "id_producto": 43,
   "cantidad": 4,
   "precio_unitario": 329900.0,
   "subtotal": 1319600.0
  },
  {
   "id_detalle": 339,
   "id_venta": 148,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 340,
   "id_venta": 148,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 341,
   "id_venta": 148,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 342,
   "id_venta": 149,
   "id_producto": 11,
   "cantidad": 5,
   "precio_unitario": 9999900.0,
   "subtotal": 49999500.0
  },
  {
   "id_detalle": 343,
   "id_venta": 149,
   "id_producto": 29,
   "cantidad": 5,
   "precio_unitario": 1099900.0,
   "subtotal": 5499500.0
  },
  {
   "id_detalle": 344,
   "id_venta": 149,
   "id_producto": 30,
   "cantidad": 3,
   "precio_unitario": 1199900.0,
   "subtotal": 3599700.0
  },
  {
   "id_detalle": 345,
   "id_venta": 149,
   "id_producto": 1,
   "cantidad": 3,
   "precio_unitario": 2199900.0,
   "subtotal": 6599700.0
  },
  {
   "id_detalle": 346,
   "id_venta": 150,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 347,
   "id_venta": 150,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 53910.0,
   "subtotal": 53910.0
  },
  {
   "id_detalle": 348,
   "id_venta": 151,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 349,
   "id_venta": 151,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 350,
   "id_venta": 151,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 351,
   "id_venta": 151,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 352,
   "id_venta": 151,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 353,
   "id_venta": 152,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 354,
   "id_venta": 153,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 355,
   "id_venta": 154,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 356,
   "id_venta": 154,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 357,
   "id_venta": 155,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 358,
   "id_venta": 155,
   "id_producto": 35,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 359,
   "id_venta": 156,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 360,
   "id_venta": 156,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 107910.0,
   "subtotal": 215820.0
  },
  {
   "id_detalle": 361,
   "id_venta": 157,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 362,
   "id_venta": 157,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 363,
   "id_venta": 157,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 364,
   "id_venta": 158,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 365,
   "id_venta": 158,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 366,
   "id_venta": 158,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 367,
   "id_venta": 159,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 368,
   "id_venta": 160,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 369,
   "id_venta": 161,
   "id_producto": 10,
   "cantidad": 4,
   "precio_unitario": 1999900.0,
   "subtotal": 7999600.0
  },
  {
   "id_detalle": 370,
   "id_venta": 161,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 371,
   "id_venta": 162,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 372,
   "id_venta": 162,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 373,
   "id_venta": 163,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 374,
   "id_venta": 164,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 375,
   "id_venta": 165,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 376,
   "id_venta": 166,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 377,
   "id_venta": 166,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 378,
   "id_venta": 166,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 379,
   "id_venta": 167,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 989910.0,
   "subtotal": 989910.0
  },
  {
   "id_detalle": 380,
   "id_venta": 168,
   "id_producto": 35,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 381,
   "id_venta": 168,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 382,
   "id_venta": 169,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 383,
   "id_venta": 169,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1799910.0,
   "subtotal": 1799910.0
  },
  {
   "id_detalle": 384,
   "id_venta": 169,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 385,
   "id_venta": 170,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 386,
   "id_venta": 171,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 387,
   "id_venta": 172,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 388,
   "id_venta": 172,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 389,
   "id_venta": 173,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 390,
   "id_venta": 173,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 391,
   "id_venta": 174,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 392,
   "id_venta": 174,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 393,
   "id_venta": 175,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 394,
   "id_venta": 175,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 395,
   "id_venta": 175,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 396,
   "id_venta": 175,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 397,
   "id_venta": 175,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 398,
   "id_venta": 176,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 399,
   "id_venta": 176,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1799910.0,
   "subtotal": 1799910.0
  },
  {
   "id_detalle": 400,
   "id_venta": 176,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 494910.0,
   "subtotal": 989820.0
  },
  {
   "id_detalle": 401,
   "id_venta": 176,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 402,
   "id_venta": 177,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 403,
   "id_venta": 178,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 404,
   "id_venta": 179,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 405,
   "id_venta": 180,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 406,
   "id_venta": 180,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 407,
   "id_venta": 181,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 408,
   "id_venta": 182,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 409,
   "id_venta": 182,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 410,
   "id_venta": 182,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 411,
   "id_venta": 183,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 412,
   "id_venta": 183,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 413,
   "id_venta": 184,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 143910.0,
   "subtotal": 143910.0
  },
  {
   "id_detalle": 414,
   "id_venta": 185,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 415,
   "id_venta": 185,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 416,
   "id_venta": 185,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 417,
   "id_venta": 186,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 418,
   "id_venta": 186,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 419,
   "id_venta": 186,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 420,
   "id_venta": 186,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 2789910.0,
   "subtotal": 5579820.0
  },
  {
   "id_detalle": 421,
   "id_venta": 187,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 422,
   "id_venta": 187,
   "id_producto": 44,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 423,
   "id_venta": 188,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 424,
   "id_venta": 188,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 425,
   "id_venta": 188,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 426,
   "id_venta": 188,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 427,
   "id_venta": 188,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 296910.0,
   "subtotal": 593820.0
  },
  {
   "id_detalle": 428,
   "id_venta": 189,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 429,
   "id_venta": 189,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 430,
   "id_venta": 190,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 431,
   "id_venta": 191,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 432,
   "id_venta": 192,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 433,
   "id_venta": 193,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 434,
   "id_venta": 193,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 435,
   "id_venta": 193,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 436,
   "id_venta": 193,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 437,
   "id_venta": 194,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 438,
   "id_venta": 194,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 439,
   "id_venta": 194,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 440,
   "id_venta": 194,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 441,
   "id_venta": 195,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 442,
   "id_venta": 196,
   "id_producto": 50,
   "cantidad": 4,
   "precio_unitario": 14900.0,
   "subtotal": 59600.0
  },
  {
   "id_detalle": 443,
   "id_venta": 197,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 444,
   "id_venta": 197,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 445,
   "id_venta": 197,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 446,
   "id_venta": 198,
   "id_producto": 31,
   "cantidad": 5,
   "precio_unitario": 899900.0,
   "subtotal": 4499500.0
  },
  {
   "id_detalle": 447,
   "id_venta": 198,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 448,
   "id_venta": 198,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 449,
   "id_venta": 199,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 450,
   "id_venta": 199,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 451,
   "id_venta": 199,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 452,
   "id_venta": 200,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 453,
   "id_venta": 200,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 454,
   "id_venta": 200,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 455,
   "id_venta": 200,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 809910.0,
   "subtotal": 809910.0
  },
  {
   "id_detalle": 456,
   "id_venta": 201,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 457,
   "id_venta": 201,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 458,
   "id_venta": 202,
   "id_producto": 27,
   "cantidad": 5,
   "precio_unitario": 89900.0,
   "subtotal": 449500.0
  },
  {
   "id_detalle": 459,
   "id_venta": 203,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 460,
   "id_venta": 204,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 461,
   "id_venta": 204,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 462,
   "id_venta": 205,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 463,
   "id_venta": 206,
   "id_producto": 28,
   "cantidad": 5,
   "precio_unitario": 329900.0,
   "subtotal": 1649500.0
  },
  {
   "id_detalle": 464,
   "id_venta": 206,
   "id_producto": 44,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 465,
   "id_venta": 207,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 466,
   "id_venta": 207,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 467,
   "id_venta": 208,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 468,
   "id_venta": 208,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 469,
   "id_venta": 208,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 197910.0,
   "subtotal": 395820.0
  },
  {
   "id_detalle": 470,
   "id_venta": 209,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 471,
   "id_venta": 209,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 472,
   "id_venta": 209,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 473,
   "id_venta": 209,
   "id_producto": 8,
   "cantidad": 5,
   "precio_unitario": 4799900.0,
   "subtotal": 23999500.0
  },
  {
   "id_detalle": 474,
   "id_venta": 210,
   "id_producto": 37,
   "cantidad": 4,
   "precio_unitario": 199900.0,
   "subtotal": 799600.0
  },
  {
   "id_detalle": 475,
   "id_venta": 210,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 476,
   "id_venta": 210,
   "id_producto": 32,
   "cantidad": 3,
   "precio_unitario": 189900.0,
   "subtotal": 569700.0
  },
  {
   "id_detalle": 477,
   "id_venta": 210,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 478,
   "id_venta": 211,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 479,
   "id_venta": 211,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 480,
   "id_venta": 212,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 481,
   "id_venta": 213,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 482,
   "id_venta": 213,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 483,
   "id_venta": 213,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 484,
   "id_venta": 213,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 485,
   "id_venta": 214,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 486,
   "id_venta": 214,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 487,
   "id_venta": 214,
   "id_producto": 50,
   "cantidad": 3,
   "precio_unitario": 14900.0,
   "subtotal": 44700.0
  },
  {
   "id_detalle": 488,
   "id_venta": 215,
   "id_producto": 36,
   "cantidad": 3,
   "precio_unitario": 79900.0,
   "subtotal": 239700.0
  },
  {
   "id_detalle": 489,
   "id_venta": 216,
   "id_producto": 16,
   "cantidad": 5,
   "precio_unitario": 1169910.0,
   "subtotal": 5849550.0
  },
  {
   "id_detalle": 490,
   "id_venta": 216,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 491,
   "id_venta": 217,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 492,
   "id_venta": 217,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 197910.0,
   "subtotal": 197910.0
  },
  {
   "id_detalle": 493,
   "id_venta": 217,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 494,
   "id_venta": 217,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 495,
   "id_venta": 217,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 496,
   "id_venta": 218,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 497,
   "id_venta": 218,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 498,
   "id_venta": 218,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 499,
   "id_venta": 219,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 500,
   "id_venta": 219,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 501,
   "id_venta": 219,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 502,
   "id_venta": 220,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 503,
   "id_venta": 220,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 504,
   "id_venta": 220,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 505,
   "id_venta": 220,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 506,
   "id_venta": 220,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 507,
   "id_venta": 221,
   "id_producto": 26,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 508,
   "id_venta": 222,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 509,
   "id_venta": 222,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 510,
   "id_venta": 222,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 511,
   "id_venta": 223,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 512,
   "id_venta": 223,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 513,
   "id_venta": 224,
   "id_producto": 11,
   "cantidad": 5,
   "precio_unitario": 9999900.0,
   "subtotal": 49999500.0
  },
  {
   "id_detalle": 514,
   "id_venta": 225,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 515,
   "id_venta": 226,
   "id_producto": 44,
   "cantidad": 4,
   "precio_unitario": 35910.0,
   "subtotal": 143640.0
  },
  {
   "id_detalle": 516,
   "id_venta": 226,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 517,
   "id_venta": 227,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 518,
   "id_venta": 227,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 519,
   "id_venta": 227,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 520,
   "id_venta": 228,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 521,
   "id_venta": 228,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 522,
   "id_venta": 228,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 523,
   "id_venta": 230,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 524,
   "id_venta": 231,
   "id_producto": 40,
   "cantidad": 4,
   "precio_unitario": 1899900.0,
   "subtotal": 7599600.0
  },
  {
   "id_detalle": 525,
   "id_venta": 231,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 526,
   "id_venta": 232,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 527,
   "id_venta": 232,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 528,
   "id_venta": 233,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 529,
   "id_venta": 234,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1079910.0,
   "subtotal": 2159820.0
  },
  {
   "id_detalle": 530,
   "id_venta": 235,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 531,
   "id_venta": 235,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 532,
   "id_venta": 236,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 35910.0,
   "subtotal": 35910.0
  },
  {
   "id_detalle": 533,
   "id_venta": 237,
   "id_producto": 35,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 534,
   "id_venta": 237,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 535,
   "id_venta": 238,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 536,
   "id_venta": 238,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 537,
   "id_venta": 239,
   "id_producto": 37,
   "cantidad": 4,
   "precio_unitario": 199900.0,
   "subtotal": 799600.0
  },
  {
   "id_detalle": 538,
   "id_venta": 239,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 539,
   "id_venta": 239,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 44910.0,
   "subtotal": 44910.0
  },
  {
   "id_detalle": 540,
   "id_venta": 240,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 541,
   "id_venta": 241,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 542,
   "id_venta": 241,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 543,
   "id_venta": 242,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 544,
   "id_venta": 242,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 545,
   "id_venta": 243,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 546,
   "id_venta": 243,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 547,
   "id_venta": 244,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 548,
   "id_venta": 245,
   "id_producto": 37,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 549,
   "id_venta": 245,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 550,
   "id_venta": 246,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 551,
   "id_venta": 246,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 552,
   "id_venta": 247,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 449910.0,
   "subtotal": 1349730.0
  },
  {
   "id_detalle": 553,
   "id_venta": 247,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 554,
   "id_venta": 248,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 555,
   "id_venta": 248,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 556,
   "id_venta": 248,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 557,
   "id_venta": 248,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 558,
   "id_venta": 249,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 559,
   "id_venta": 249,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 560,
   "id_venta": 250,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 561,
   "id_venta": 250,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 562,
   "id_venta": 250,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 563,
   "id_venta": 251,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 564,
   "id_venta": 251,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 674910.0,
   "subtotal": 674910.0
  },
  {
   "id_detalle": 565,
   "id_venta": 251,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 566,
   "id_venta": 252,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 567,
   "id_venta": 252,
   "id_producto": 33,
   "cantidad": 3,
   "precio_unitario": 169900.0,
   "subtotal": 509700.0
  },
  {
   "id_detalle": 568,
   "id_venta": 252,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 569,
   "id_venta": 252,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 570,
   "id_venta": 253,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 571,
   "id_venta": 253,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 572,
   "id_venta": 254,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 573,
   "id_venta": 255,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 574,
   "id_venta": 256,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 575,
   "id_venta": 256,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 576,
   "id_venta": 257,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 577,
   "id_venta": 257,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 578,
   "id_venta": 258,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 579,
   "id_venta": 258,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 580,
   "id_venta": 258,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 581,
   "id_venta": 259,
   "id_producto": 13,
   "cantidad": 4,
   "precio_unitario": 549900.0,
   "subtotal": 2199600.0
  },
  {
   "id_detalle": 582,
   "id_venta": 259,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 583,
   "id_venta": 260,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 584,
   "id_venta": 260,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 585,
   "id_venta": 260,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 586,
   "id_venta": 260,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 587,
   "id_venta": 260,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 588,
   "id_venta": 261,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 589,
   "id_venta": 261,
   "id_producto": 36,
   "cantidad": 4,
   "precio_unitario": 79900.0,
   "subtotal": 319600.0
  },
  {
   "id_detalle": 590,
   "id_venta": 263,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 591,
   "id_venta": 263,
   "id_producto": 44,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 592,
   "id_venta": 263,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 593,
   "id_venta": 264,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 594,
   "id_venta": 264,
   "id_producto": 18,
   "cantidad": 4,
   "precio_unitario": 189900.0,
   "subtotal": 759600.0
  },
  {
   "id_detalle": 595,
   "id_venta": 265,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 13410.0,
   "subtotal": 13410.0
  },
  {
   "id_detalle": 596,
   "id_venta": 265,
   "id_producto": 7,
   "cantidad": 4,
   "precio_unitario": 3999900.0,
   "subtotal": 15999600.0
  },
  {
   "id_detalle": 597,
   "id_venta": 266,
   "id_producto": 37,
   "cantidad": 5,
   "precio_unitario": 199900.0,
   "subtotal": 999500.0
  },
  {
   "id_detalle": 598,
   "id_venta": 266,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 599,
   "id_venta": 266,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 600,
   "id_venta": 266,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 601,
   "id_venta": 267,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 602,
   "id_venta": 268,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 603,
   "id_venta": 268,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 604,
   "id_venta": 268,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 605,
   "id_venta": 268,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 606,
   "id_venta": 268,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 607,
   "id_venta": 270,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 608,
   "id_venta": 270,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 609,
   "id_venta": 271,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 610,
   "id_venta": 272,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 13410.0,
   "subtotal": 13410.0
  },
  {
   "id_detalle": 611,
   "id_venta": 272,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 612,
   "id_venta": 273,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 613,
   "id_venta": 274,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 614,
   "id_venta": 274,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 615,
   "id_venta": 274,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 616,
   "id_venta": 275,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2249910.0,
   "subtotal": 4499820.0
  },
  {
   "id_detalle": 617,
   "id_venta": 275,
   "id_producto": 7,
   "cantidad": 4,
   "precio_unitario": 3999900.0,
   "subtotal": 15999600.0
  },
  {
   "id_detalle": 618,
   "id_venta": 275,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 619,
   "id_venta": 276,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 620,
   "id_venta": 277,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 621,
   "id_venta": 277,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 622,
   "id_venta": 278,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 623,
   "id_venta": 278,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 624,
   "id_venta": 278,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 625,
   "id_venta": 279,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 626,
   "id_venta": 280,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 627,
   "id_venta": 280,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 628,
   "id_venta": 282,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 629,
   "id_venta": 283,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 630,
   "id_venta": 284,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1169910.0,
   "subtotal": 2339820.0
  },
  {
   "id_detalle": 631,
   "id_venta": 284,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 632,
   "id_venta": 284,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 633,
   "id_venta": 284,
   "id_producto": 13,
   "cantidad": 4,
   "precio_unitario": 549900.0,
   "subtotal": 2199600.0
  },
  {
   "id_detalle": 634,
   "id_venta": 284,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 635,
   "id_venta": 285,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 636,
   "id_venta": 286,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 637,
   "id_venta": 286,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 638,
   "id_venta": 287,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 639,
   "id_venta": 287,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 640,
   "id_venta": 287,
   "id_producto": 15,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 641,
   "id_venta": 288,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 642,
   "id_venta": 288,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 643,
   "id_venta": 288,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 644,
   "id_venta": 289,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 645,
   "id_venta": 289,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 646,
   "id_venta": 289,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 647,
   "id_venta": 290,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 440910.0,
   "subtotal": 881820.0
  },
  {
   "id_detalle": 648,
   "id_venta": 291,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 440910.0,
   "subtotal": 440910.0
  },
  {
   "id_detalle": 649,
   "id_venta": 291,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 650,
   "id_venta": 291,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 651,
   "id_venta": 292,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 107910.0,
   "subtotal": 107910.0
  },
  {
   "id_detalle": 652,
   "id_venta": 292,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 653,
   "id_venta": 292,
   "id_producto": 40,
   "cantidad": 4,
   "precio_unitario": 1899900.0,
   "subtotal": 7599600.0
  },
  {
   "id_detalle": 654,
   "id_venta": 293,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 655,
   "id_venta": 293,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 656,
   "id_venta": 294,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 657,
   "id_venta": 294,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 658,
   "id_venta": 295,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 659,
   "id_venta": 295,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 660,
   "id_venta": 296,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 661,
   "id_venta": 296,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 662,
   "id_venta": 296,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 663,
   "id_venta": 296,
   "id_producto": 14,
   "cantidad": 3,
   "precio_unitario": 749900.0,
   "subtotal": 2249700.0
  },
  {
   "id_detalle": 664,
   "id_venta": 296,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 665,
   "id_venta": 297,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 666,
   "id_venta": 297,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 667,
   "id_venta": 298,
   "id_producto": 50,
   "cantidad": 3,
   "precio_unitario": 14900.0,
   "subtotal": 44700.0
  },
  {
   "id_detalle": 668,
   "id_venta": 298,
   "id_producto": 22,
   "cantidad": 4,
   "precio_unitario": 499900.0,
   "subtotal": 1999600.0
  },
  {
   "id_detalle": 669,
   "id_venta": 298,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 670,
   "id_venta": 299,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 671,
   "id_venta": 299,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 672,
   "id_venta": 300,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 673,
   "id_venta": 301,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 674,
   "id_venta": 301,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 675,
   "id_venta": 302,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 676,
   "id_venta": 302,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 677,
   "id_venta": 302,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 678,
   "id_venta": 303,
   "id_producto": 8,
   "cantidad": 4,
   "precio_unitario": 4799900.0,
   "subtotal": 19199600.0
  },
  {
   "id_detalle": 679,
   "id_venta": 303,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 680,
   "id_venta": 303,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 681,
   "id_venta": 303,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 682,
   "id_venta": 304,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 683,
   "id_venta": 304,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 684,
   "id_venta": 304,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 685,
   "id_venta": 305,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 109900.0,
   "subtotal": 329700.0
  },
  {
   "id_detalle": 686,
   "id_venta": 305,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 687,
   "id_venta": 305,
   "id_producto": 2,
   "cantidad": 5,
   "precio_unitario": 2519910.0,
   "subtotal": 12599550.0
  },
  {
   "id_detalle": 688,
   "id_venta": 305,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 689,
   "id_venta": 306,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 116910.0,
   "subtotal": 233820.0
  },
  {
   "id_detalle": 690,
   "id_venta": 306,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 691,
   "id_venta": 306,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 692,
   "id_venta": 306,
   "id_producto": 26,
   "cantidad": 5,
   "precio_unitario": 39900.0,
   "subtotal": 199500.0
  },
  {
   "id_detalle": 693,
   "id_venta": 307,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 694,
   "id_venta": 308,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 695,
   "id_venta": 309,
   "id_producto": 9,
   "cantidad": 5,
   "precio_unitario": 2599900.0,
   "subtotal": 12999500.0
  },
  {
   "id_detalle": 696,
   "id_venta": 309,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 697,
   "id_venta": 310,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 698,
   "id_venta": 310,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 699,
   "id_venta": 310,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 700,
   "id_venta": 311,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 701,
   "id_venta": 312,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 702,
   "id_venta": 313,
   "id_producto": 32,
   "cantidad": 3,
   "precio_unitario": 189900.0,
   "subtotal": 569700.0
  },
  {
   "id_detalle": 703,
   "id_venta": 313,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 704,
   "id_venta": 313,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 705,
   "id_venta": 313,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 706,
   "id_venta": 314,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 707,
   "id_venta": 315,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 708,
   "id_venta": 315,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 709,
   "id_venta": 315,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 710,
   "id_venta": 316,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 80910.0,
   "subtotal": 80910.0
  },
  {
   "id_detalle": 711,
   "id_venta": 317,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 712,
   "id_venta": 317,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 713,
   "id_venta": 317,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 714,
   "id_venta": 318,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 715,
   "id_venta": 318,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 716,
   "id_venta": 318,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 717,
   "id_venta": 318,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 718,
   "id_venta": 319,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 719,
   "id_venta": 320,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 674910.0,
   "subtotal": 674910.0
  },
  {
   "id_detalle": 720,
   "id_venta": 320,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 721,
   "id_venta": 321,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 722,
   "id_venta": 321,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 723,
   "id_venta": 321,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 724,
   "id_venta": 321,
   "id_producto": 40,
   "cantidad": 4,
   "precio_unitario": 1709910.0,
   "subtotal": 6839640.0
  },
  {
   "id_detalle": 725,
   "id_venta": 321,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 726,
   "id_venta": 322,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 727,
   "id_venta": 323,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 728,
   "id_venta": 323,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 729,
   "id_venta": 323,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 730,
   "id_venta": 323,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 731,
   "id_venta": 323,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 732,
   "id_venta": 324,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 733,
   "id_venta": 324,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 734,
   "id_venta": 324,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 735,
   "id_venta": 325,
   "id_producto": 37,
   "cantidad": 4,
   "precio_unitario": 199900.0,
   "subtotal": 799600.0
  },
  {
   "id_detalle": 736,
   "id_venta": 325,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 737,
   "id_venta": 326,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 738,
   "id_venta": 326,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 739,
   "id_venta": 327,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 740,
   "id_venta": 327,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 741,
   "id_venta": 327,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 742,
   "id_venta": 327,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 743,
   "id_venta": 328,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 744,
   "id_venta": 328,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 674910.0,
   "subtotal": 674910.0
  },
  {
   "id_detalle": 745,
   "id_venta": 329,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 746,
   "id_venta": 329,
   "id_producto": 20,
   "cantidad": 3,
   "precio_unitario": 129900.0,
   "subtotal": 389700.0
  },
  {
   "id_detalle": 747,
   "id_venta": 330,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 748,
   "id_venta": 331,
   "id_producto": 20,
   "cantidad": 3,
   "precio_unitario": 129900.0,
   "subtotal": 389700.0
  },
  {
   "id_detalle": 749,
   "id_venta": 331,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 750,
   "id_venta": 332,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 751,
   "id_venta": 332,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 752,
   "id_venta": 333,
   "id_producto": 31,
   "cantidad": 3,
   "precio_unitario": 809910.0,
   "subtotal": 2429730.0
  },
  {
   "id_detalle": 753,
   "id_venta": 334,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 754,
   "id_venta": 334,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 755,
   "id_venta": 334,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 756,
   "id_venta": 335,
   "id_producto": 31,
   "cantidad": 3,
   "precio_unitario": 899900.0,
   "subtotal": 2699700.0
  },
  {
   "id_detalle": 757,
   "id_venta": 335,
   "id_producto": 15,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 758,
   "id_venta": 335,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 759,
   "id_venta": 336,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 760,
   "id_venta": 337,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 761,
   "id_venta": 337,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 762,
   "id_venta": 338,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 763,
   "id_venta": 338,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 764,
   "id_venta": 339,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 197910.0,
   "subtotal": 395820.0
  },
  {
   "id_detalle": 765,
   "id_venta": 340,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 766,
   "id_venta": 341,
   "id_producto": 6,
   "cantidad": 5,
   "precio_unitario": 2499900.0,
   "subtotal": 12499500.0
  },
  {
   "id_detalle": 767,
   "id_venta": 341,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 768,
   "id_venta": 341,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 769,
   "id_venta": 341,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 770,
   "id_venta": 342,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 771,
   "id_venta": 342,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 772,
   "id_venta": 342,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 773,
   "id_venta": 343,
   "id_producto": 32,
   "cantidad": 5,
   "precio_unitario": 189900.0,
   "subtotal": 949500.0
  },
  {
   "id_detalle": 774,
   "id_venta": 343,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 775,
   "id_venta": 343,
   "id_producto": 28,
   "cantidad": 3,
   "precio_unitario": 329900.0,
   "subtotal": 989700.0
  },
  {
   "id_detalle": 776,
   "id_venta": 344,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 777,
   "id_venta": 344,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 778,
   "id_venta": 345,
   "id_producto": 38,
   "cantidad": 4,
   "precio_unitario": 449910.0,
   "subtotal": 1799640.0
  },
  {
   "id_detalle": 779,
   "id_venta": 345,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 780,
   "id_venta": 346,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 781,
   "id_venta": 346,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 782,
   "id_venta": 346,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 783,
   "id_venta": 347,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 784,
   "id_venta": 348,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 785,
   "id_venta": 348,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 786,
   "id_venta": 348,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 787,
   "id_venta": 349,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 788,
   "id_venta": 349,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 789,
   "id_venta": 350,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 790,
   "id_venta": 350,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 791,
   "id_venta": 351,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 792,
   "id_venta": 351,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 793,
   "id_venta": 351,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 794,
   "id_venta": 351,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 795,
   "id_venta": 352,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 796,
   "id_venta": 352,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 797,
   "id_venta": 352,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 798,
   "id_venta": 352,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 799,
   "id_venta": 353,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 800,
   "id_venta": 354,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 801,
   "id_venta": 355,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 802,
   "id_venta": 355,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 803,
   "id_venta": 355,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 804,
   "id_venta": 355,
   "id_producto": 17,
   "cantidad": 3,
   "precio_unitario": 1099900.0,
   "subtotal": 3299700.0
  },
  {
   "id_detalle": 805,
   "id_venta": 355,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 806,
   "id_venta": 356,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 807,
   "id_venta": 357,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 808,
   "id_venta": 357,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 809,
   "id_venta": 358,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 810,
   "id_venta": 358,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 811,
   "id_venta": 359,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 812,
   "id_venta": 359,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 813,
   "id_venta": 359,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 814,
   "id_venta": 360,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 815,
   "id_venta": 361,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 816,
   "id_venta": 363,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 817,
   "id_venta": 363,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 35910.0,
   "subtotal": 107730.0
  },
  {
   "id_detalle": 818,
   "id_venta": 364,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 819,
   "id_venta": 364,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 820,
   "id_venta": 365,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 821,
   "id_venta": 365,
   "id_producto": 26,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 822,
   "id_venta": 365,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 823,
   "id_venta": 365,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 824,
   "id_venta": 365,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 825,
   "id_venta": 366,
   "id_producto": 11,
   "cantidad": 3,
   "precio_unitario": 8999910.0,
   "subtotal": 26999730.0
  },
  {
   "id_detalle": 826,
   "id_venta": 366,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 827,
   "id_venta": 367,
   "id_producto": 27,
   "cantidad": 4,
   "precio_unitario": 89900.0,
   "subtotal": 359600.0
  },
  {
   "id_detalle": 828,
   "id_venta": 367,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 829,
   "id_venta": 368,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 830,
   "id_venta": 368,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 831,
   "id_venta": 368,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 832,
   "id_venta": 368,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 833,
   "id_venta": 368,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 834,
   "id_venta": 369,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 835,
   "id_venta": 369,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 2789910.0,
   "subtotal": 2789910.0
  },
  {
   "id_detalle": 836,
   "id_venta": 369,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3599910.0,
   "subtotal": 3599910.0
  },
  {
   "id_detalle": 837,
   "id_venta": 369,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 838,
   "id_venta": 370,
   "id_producto": 27,
   "cantidad": 3,
   "precio_unitario": 89900.0,
   "subtotal": 269700.0
  },
  {
   "id_detalle": 839,
   "id_venta": 371,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 840,
   "id_venta": 371,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 841,
   "id_venta": 372,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 842,
   "id_venta": 372,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 843,
   "id_venta": 373,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 844,
   "id_venta": 374,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 845,
   "id_venta": 374,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 1979910.0,
   "subtotal": 3959820.0
  },
  {
   "id_detalle": 846,
   "id_venta": 374,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 847,
   "id_venta": 374,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 848,
   "id_venta": 375,
   "id_producto": 16,
   "cantidad": 5,
   "precio_unitario": 1169910.0,
   "subtotal": 5849550.0
  },
  {
   "id_detalle": 849,
   "id_venta": 375,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 850,
   "id_venta": 376,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 98910.0,
   "subtotal": 197820.0
  },
  {
   "id_detalle": 851,
   "id_venta": 376,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 852,
   "id_venta": 376,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 853,
   "id_venta": 377,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3149910.0,
   "subtotal": 3149910.0
  },
  {
   "id_detalle": 854,
   "id_venta": 377,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 855,
   "id_venta": 377,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 856,
   "id_venta": 378,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 857,
   "id_venta": 378,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 858,
   "id_venta": 379,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 859,
   "id_venta": 379,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 860,
   "id_venta": 380,
   "id_producto": 12,
   "cantidad": 4,
   "precio_unitario": 2969910.0,
   "subtotal": 11879640.0
  },
  {
   "id_detalle": 861,
   "id_venta": 380,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 862,
   "id_venta": 382,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 863,
   "id_venta": 383,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 864,
   "id_venta": 383,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 865,
   "id_venta": 384,
   "id_producto": 46,
   "cantidad": 5,
   "precio_unitario": 119900.0,
   "subtotal": 599500.0
  },
  {
   "id_detalle": 866,
   "id_venta": 384,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 867,
   "id_venta": 384,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 868,
   "id_venta": 384,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 869,
   "id_venta": 385,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 870,
   "id_venta": 386,
   "id_producto": 10,
   "cantidad": 5,
   "precio_unitario": 1999900.0,
   "subtotal": 9999500.0
  },
  {
   "id_detalle": 871,
   "id_venta": 386,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 872,
   "id_venta": 386,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 873,
   "id_venta": 386,
   "id_producto": 35,
   "cantidad": 5,
   "precio_unitario": 39900.0,
   "subtotal": 199500.0
  },
  {
   "id_detalle": 874,
   "id_venta": 387,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 71910.0,
   "subtotal": 71910.0
  },
  {
   "id_detalle": 875,
   "id_venta": 388,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 13410.0,
   "subtotal": 13410.0
  },
  {
   "id_detalle": 876,
   "id_venta": 389,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 877,
   "id_venta": 389,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 878,
   "id_venta": 389,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 879,
   "id_venta": 389,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 880,
   "id_venta": 390,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 881,
   "id_venta": 390,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 882,
   "id_venta": 390,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 883,
   "id_venta": 391,
   "id_producto": 37,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 884,
   "id_venta": 391,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 885,
   "id_venta": 392,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 886,
   "id_venta": 393,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 887,
   "id_venta": 394,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 888,
   "id_venta": 394,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 889,
   "id_venta": 395,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 890,
   "id_venta": 395,
   "id_producto": 4,
   "cantidad": 4,
   "precio_unitario": 3499900.0,
   "subtotal": 13999600.0
  },
  {
   "id_detalle": 891,
   "id_venta": 396,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 892,
   "id_venta": 397,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 893,
   "id_venta": 397,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 894,
   "id_venta": 398,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 895,
   "id_venta": 399,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2599900.0,
   "subtotal": 7799700.0
  },
  {
   "id_detalle": 896,
   "id_venta": 400,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 809910.0,
   "subtotal": 1619820.0
  },
  {
   "id_detalle": 897,
   "id_venta": 401,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 898,
   "id_venta": 401,
   "id_producto": 7,
   "cantidad": 3,
   "precio_unitario": 3999900.0,
   "subtotal": 11999700.0
  },
  {
   "id_detalle": 899,
   "id_venta": 401,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4319910.0,
   "subtotal": 4319910.0
  },
  {
   "id_detalle": 900,
   "id_venta": 402,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 901,
   "id_venta": 402,
   "id_producto": 14,
   "cantidad": 3,
   "precio_unitario": 749900.0,
   "subtotal": 2249700.0
  },
  {
   "id_detalle": 902,
   "id_venta": 402,
   "id_producto": 46,
   "cantidad": 5,
   "precio_unitario": 107910.0,
   "subtotal": 539550.0
  },
  {
   "id_detalle": 903,
   "id_venta": 404,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 904,
   "id_venta": 405,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 905,
   "id_venta": 405,
   "id_producto": 29,
   "cantidad": 3,
   "precio_unitario": 1099900.0,
   "subtotal": 3299700.0
  },
  {
   "id_detalle": 906,
   "id_venta": 405,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 907,
   "id_venta": 406,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 908,
   "id_venta": 406,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 909,
   "id_venta": 406,
   "id_producto": 26,
   "cantidad": 5,
   "precio_unitario": 35910.0,
   "subtotal": 179550.0
  },
  {
   "id_detalle": 910,
   "id_venta": 407,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 911,
   "id_venta": 407,
   "id_producto": 38,
   "cantidad": 4,
   "precio_unitario": 499900.0,
   "subtotal": 1999600.0
  },
  {
   "id_detalle": 912,
   "id_venta": 407,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 913,
   "id_venta": 408,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 914,
   "id_venta": 409,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 915,
   "id_venta": 410,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 916,
   "id_venta": 410,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 917,
   "id_venta": 411,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 918,
   "id_venta": 411,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 919,
   "id_venta": 411,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 920,
   "id_venta": 411,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 921,
   "id_venta": 413,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 44910.0,
   "subtotal": 44910.0
  },
  {
   "id_detalle": 922,
   "id_venta": 413,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 923,
   "id_venta": 414,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 924,
   "id_venta": 415,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 925,
   "id_venta": 415,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 926,
   "id_venta": 415,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 927,
   "id_venta": 415,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 928,
   "id_venta": 415,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 929,
   "id_venta": 416,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2249910.0,
   "subtotal": 4499820.0
  },
  {
   "id_detalle": 930,
   "id_venta": 416,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 107910.0,
   "subtotal": 107910.0
  },
  {
   "id_detalle": 931,
   "id_venta": 417,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 932,
   "id_venta": 417,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 933,
   "id_venta": 418,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 934,
   "id_venta": 418,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 935,
   "id_venta": 418,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 936,
   "id_venta": 419,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 937,
   "id_venta": 419,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 938,
   "id_venta": 420,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 939,
   "id_venta": 421,
   "id_producto": 42,
   "cantidad": 4,
   "precio_unitario": 219900.0,
   "subtotal": 879600.0
  },
  {
   "id_detalle": 940,
   "id_venta": 421,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 941,
   "id_venta": 422,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 942,
   "id_venta": 422,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 943,
   "id_venta": 423,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 944,
   "id_venta": 423,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 945,
   "id_venta": 423,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 946,
   "id_venta": 424,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 947,
   "id_venta": 425,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 948,
   "id_venta": 425,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 949,
   "id_venta": 425,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 950,
   "id_venta": 425,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 951,
   "id_venta": 425,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 952,
   "id_venta": 426,
   "id_producto": 11,
   "cantidad": 3,
   "precio_unitario": 9999900.0,
   "subtotal": 29999700.0
  },
  {
   "id_detalle": 953,
   "id_venta": 427,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 954,
   "id_venta": 427,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 955,
   "id_venta": 428,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 956,
   "id_venta": 428,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 957,
   "id_venta": 430,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 958,
   "id_venta": 430,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 959,
   "id_venta": 430,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 960,
   "id_venta": 432,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 961,
   "id_venta": 433,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 962,
   "id_venta": 433,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 963,
   "id_venta": 433,
   "id_producto": 48,
   "cantidad": 5,
   "precio_unitario": 269900.0,
   "subtotal": 1349500.0
  },
  {
   "id_detalle": 964,
   "id_venta": 434,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 965,
   "id_venta": 434,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 966,
   "id_venta": 434,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 967,
   "id_venta": 434,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 968,
   "id_venta": 435,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 969,
   "id_venta": 435,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 970,
   "id_venta": 436,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 971,
   "id_venta": 436,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 972,
   "id_venta": 436,
   "id_producto": 6,
   "cantidad": 5,
   "precio_unitario": 2499900.0,
   "subtotal": 12499500.0
  },
  {
   "id_detalle": 973,
   "id_venta": 436,
   "id_producto": 21,
   "cantidad": 5,
   "precio_unitario": 419900.0,
   "subtotal": 2099500.0
  },
  {
   "id_detalle": 974,
   "id_venta": 437,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 975,
   "id_venta": 437,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 976,
   "id_venta": 437,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1799910.0,
   "subtotal": 1799910.0
  },
  {
   "id_detalle": 977,
   "id_venta": 438,
   "id_producto": 23,
   "cantidad": 5,
   "precio_unitario": 49900.0,
   "subtotal": 249500.0
  },
  {
   "id_detalle": 978,
   "id_venta": 439,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 979,
   "id_venta": 440,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 980,
   "id_venta": 440,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 981,
   "id_venta": 440,
   "id_producto": 19,
   "cantidad": 4,
   "precio_unitario": 159900.0,
   "subtotal": 639600.0
  },
  {
   "id_detalle": 982,
   "id_venta": 442,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 983,
   "id_venta": 442,
   "id_producto": 9,
   "cantidad": 2,
   "precio_unitario": 2599900.0,
   "subtotal": 5199800.0
  },
  {
   "id_detalle": 984,
   "id_venta": 442,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 674910.0,
   "subtotal": 1349820.0
  },
  {
   "id_detalle": 985,
   "id_venta": 442,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 986,
   "id_venta": 442,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 987,
   "id_venta": 444,
   "id_producto": 29,
   "cantidad": 3,
   "precio_unitario": 1099900.0,
   "subtotal": 3299700.0
  },
  {
   "id_detalle": 988,
   "id_venta": 445,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 989,
   "id_venta": 445,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 990,
   "id_venta": 446,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 991,
   "id_venta": 446,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 992,
   "id_venta": 447,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 993,
   "id_venta": 447,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 994,
   "id_venta": 447,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 995,
   "id_venta": 448,
   "id_producto": 17,
   "cantidad": 4,
   "precio_unitario": 1099900.0,
   "subtotal": 4399600.0
  },
  {
   "id_detalle": 996,
   "id_venta": 448,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 997,
   "id_venta": 449,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 998,
   "id_venta": 451,
   "id_producto": 13,
   "cantidad": 3,
   "precio_unitario": 549900.0,
   "subtotal": 1649700.0
  },
  {
   "id_detalle": 999,
   "id_venta": 452,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 1000,
   "id_venta": 452,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1001,
   "id_venta": 453,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1002,
   "id_venta": 453,
   "id_producto": 32,
   "cantidad": 5,
   "precio_unitario": 170910.0,
   "subtotal": 854550.0
  },
  {
   "id_detalle": 1003,
   "id_venta": 453,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1004,
   "id_venta": 454,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1005,
   "id_venta": 455,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1006,
   "id_venta": 455,
   "id_producto": 23,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 1007,
   "id_venta": 455,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1008,
   "id_venta": 456,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1009,
   "id_venta": 456,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1010,
   "id_venta": 456,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1011,
   "id_venta": 457,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1012,
   "id_venta": 458,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1013,
   "id_venta": 458,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1014,
   "id_venta": 459,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 1015,
   "id_venta": 459,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1016,
   "id_venta": 459,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1017,
   "id_venta": 460,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 1018,
   "id_venta": 460,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1019,
   "id_venta": 460,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 98910.0,
   "subtotal": 197820.0
  },
  {
   "id_detalle": 1020,
   "id_venta": 460,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1021,
   "id_venta": 461,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1022,
   "id_venta": 463,
   "id_producto": 26,
   "cantidad": 5,
   "precio_unitario": 39900.0,
   "subtotal": 199500.0
  },
  {
   "id_detalle": 1023,
   "id_venta": 464,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1024,
   "id_venta": 464,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 1025,
   "id_venta": 464,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1026,
   "id_venta": 465,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1027,
   "id_venta": 465,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1028,
   "id_venta": 466,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1029,
   "id_venta": 466,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1030,
   "id_venta": 467,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 1031,
   "id_venta": 467,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1032,
   "id_venta": 467,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1033,
   "id_venta": 467,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1034,
   "id_venta": 467,
   "id_producto": 17,
   "cantidad": 5,
   "precio_unitario": 1099900.0,
   "subtotal": 5499500.0
  },
  {
   "id_detalle": 1035,
   "id_venta": 468,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1036,
   "id_venta": 468,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1037,
   "id_venta": 468,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1038,
   "id_venta": 469,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1039,
   "id_venta": 469,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1040,
   "id_venta": 470,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1041,
   "id_venta": 470,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1042,
   "id_venta": 470,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1043,
   "id_venta": 471,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1044,
   "id_venta": 471,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1045,
   "id_venta": 472,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1046,
   "id_venta": 472,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1047,
   "id_venta": 473,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1048,
   "id_venta": 473,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1049,
   "id_venta": 474,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1050,
   "id_venta": 474,
   "id_producto": 22,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 1051,
   "id_venta": 475,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1052,
   "id_venta": 475,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1053,
   "id_venta": 476,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1054,
   "id_venta": 477,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 1055,
   "id_venta": 478,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1056,
   "id_venta": 479,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1057,
   "id_venta": 480,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1058,
   "id_venta": 481,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1059,
   "id_venta": 481,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1060,
   "id_venta": 482,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1061,
   "id_venta": 483,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1062,
   "id_venta": 483,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1063,
   "id_venta": 483,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 989910.0,
   "subtotal": 989910.0
  },
  {
   "id_detalle": 1064,
   "id_venta": 483,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1065,
   "id_venta": 484,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1066,
   "id_venta": 484,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1067,
   "id_venta": 484,
   "id_producto": 41,
   "cantidad": 5,
   "precio_unitario": 199900.0,
   "subtotal": 999500.0
  },
  {
   "id_detalle": 1068,
   "id_venta": 485,
   "id_producto": 44,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 1069,
   "id_venta": 485,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1070,
   "id_venta": 485,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1071,
   "id_venta": 485,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 71910.0,
   "subtotal": 71910.0
  },
  {
   "id_detalle": 1072,
   "id_venta": 486,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1073,
   "id_venta": 486,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1074,
   "id_venta": 486,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1075,
   "id_venta": 487,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1076,
   "id_venta": 487,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1077,
   "id_venta": 487,
   "id_producto": 32,
   "cantidad": 3,
   "precio_unitario": 189900.0,
   "subtotal": 569700.0
  },
  {
   "id_detalle": 1078,
   "id_venta": 487,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1079,
   "id_venta": 487,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1080,
   "id_venta": 488,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1081,
   "id_venta": 488,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1082,
   "id_venta": 488,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1083,
   "id_venta": 488,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1084,
   "id_venta": 489,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 1085,
   "id_venta": 489,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 98910.0,
   "subtotal": 197820.0
  },
  {
   "id_detalle": 1086,
   "id_venta": 490,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1087,
   "id_venta": 491,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1088,
   "id_venta": 491,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1089,
   "id_venta": 491,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1090,
   "id_venta": 492,
   "id_producto": 4,
   "cantidad": 3,
   "precio_unitario": 3499900.0,
   "subtotal": 10499700.0
  },
  {
   "id_detalle": 1091,
   "id_venta": 493,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1092,
   "id_venta": 494,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1093,
   "id_venta": 494,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1094,
   "id_venta": 495,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1095,
   "id_venta": 496,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1096,
   "id_venta": 496,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1097,
   "id_venta": 496,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 116910.0,
   "subtotal": 116910.0
  },
  {
   "id_detalle": 1098,
   "id_venta": 496,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1099,
   "id_venta": 496,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1100,
   "id_venta": 497,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 1101,
   "id_venta": 498,
   "id_producto": 3,
   "cantidad": 3,
   "precio_unitario": 3099900.0,
   "subtotal": 9299700.0
  },
  {
   "id_detalle": 1102,
   "id_venta": 498,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1103,
   "id_venta": 498,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1104,
   "id_venta": 499,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1105,
   "id_venta": 500,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1106,
   "id_venta": 501,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1107,
   "id_venta": 501,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1108,
   "id_venta": 501,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1109,
   "id_venta": 502,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1110,
   "id_venta": 503,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 1111,
   "id_venta": 504,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1112,
   "id_venta": 505,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1113,
   "id_venta": 505,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 1114,
   "id_venta": 505,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1115,
   "id_venta": 506,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 71910.0,
   "subtotal": 71910.0
  },
  {
   "id_detalle": 1116,
   "id_venta": 506,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1117,
   "id_venta": 507,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1118,
   "id_venta": 507,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 1119,
   "id_venta": 507,
   "id_producto": 25,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1120,
   "id_venta": 508,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1121,
   "id_venta": 509,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1122,
   "id_venta": 509,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 1123,
   "id_venta": 509,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1124,
   "id_venta": 509,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1125,
   "id_venta": 510,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1126,
   "id_venta": 511,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1127,
   "id_venta": 511,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1128,
   "id_venta": 512,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 53910.0,
   "subtotal": 53910.0
  },
  {
   "id_detalle": 1129,
   "id_venta": 512,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1130,
   "id_venta": 512,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1131,
   "id_venta": 513,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1132,
   "id_venta": 513,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1133,
   "id_venta": 514,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 1134,
   "id_venta": 515,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1135,
   "id_venta": 516,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1136,
   "id_venta": 516,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1137,
   "id_venta": 516,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1138,
   "id_venta": 517,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 1139,
   "id_venta": 517,
   "id_producto": 3,
   "cantidad": 3,
   "precio_unitario": 3099900.0,
   "subtotal": 9299700.0
  },
  {
   "id_detalle": 1140,
   "id_venta": 518,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1141,
   "id_venta": 518,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1142,
   "id_venta": 519,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1143,
   "id_venta": 519,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1144,
   "id_venta": 519,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1145,
   "id_venta": 519,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1146,
   "id_venta": 520,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1147,
   "id_venta": 520,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1148,
   "id_venta": 521,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1149,
   "id_venta": 522,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1150,
   "id_venta": 522,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1151,
   "id_venta": 523,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1152,
   "id_venta": 524,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1153,
   "id_venta": 524,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1154,
   "id_venta": 524,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1155,
   "id_venta": 525,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1156,
   "id_venta": 525,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4319910.0,
   "subtotal": 4319910.0
  },
  {
   "id_detalle": 1157,
   "id_venta": 526,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1158,
   "id_venta": 527,
   "id_producto": 25,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1159,
   "id_venta": 527,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1160,
   "id_venta": 528,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1161,
   "id_venta": 528,
   "id_producto": 48,
   "cantidad": 5,
   "precio_unitario": 269900.0,
   "subtotal": 1349500.0
  },
  {
   "id_detalle": 1162,
   "id_venta": 529,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1163,
   "id_venta": 530,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1164,
   "id_venta": 530,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 1165,
   "id_venta": 531,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1166,
   "id_venta": 532,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1167,
   "id_venta": 532,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1168,
   "id_venta": 533,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1169,
   "id_venta": 534,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1170,
   "id_venta": 534,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1171,
   "id_venta": 535,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1172,
   "id_venta": 536,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1173,
   "id_venta": 537,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 449910.0,
   "subtotal": 449910.0
  },
  {
   "id_detalle": 1174,
   "id_venta": 537,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 1175,
   "id_venta": 538,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 1176,
   "id_venta": 538,
   "id_producto": 45,
   "cantidad": 3,
   "precio_unitario": 59900.0,
   "subtotal": 179700.0
  },
  {
   "id_detalle": 1177,
   "id_venta": 538,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 1178,
   "id_venta": 539,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1179,
   "id_venta": 540,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1180,
   "id_venta": 540,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1181,
   "id_venta": 541,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1182,
   "id_venta": 541,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1183,
   "id_venta": 541,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 1184,
   "id_venta": 541,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1185,
   "id_venta": 542,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1186,
   "id_venta": 542,
   "id_producto": 9,
   "cantidad": 4,
   "precio_unitario": 2599900.0,
   "subtotal": 10399600.0
  },
  {
   "id_detalle": 1187,
   "id_venta": 543,
   "id_producto": 40,
   "cantidad": 3,
   "precio_unitario": 1899900.0,
   "subtotal": 5699700.0
  },
  {
   "id_detalle": 1188,
   "id_venta": 543,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1189,
   "id_venta": 544,
   "id_producto": 49,
   "cantidad": 4,
   "precio_unitario": 49900.0,
   "subtotal": 199600.0
  },
  {
   "id_detalle": 1190,
   "id_venta": 545,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1191,
   "id_venta": 545,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 1192,
   "id_venta": 545,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1193,
   "id_venta": 545,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1194,
   "id_venta": 546,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2599900.0,
   "subtotal": 7799700.0
  },
  {
   "id_detalle": 1195,
   "id_venta": 546,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1196,
   "id_venta": 546,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1197,
   "id_venta": 546,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 1198,
   "id_venta": 547,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1199,
   "id_venta": 547,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1200,
   "id_venta": 547,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1201,
   "id_venta": 548,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1202,
   "id_venta": 548,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 1203,
   "id_venta": 549,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 1204,
   "id_venta": 550,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1205,
   "id_venta": 551,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1206,
   "id_venta": 551,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1207,
   "id_venta": 551,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1208,
   "id_venta": 551,
   "id_producto": 42,
   "cantidad": 4,
   "precio_unitario": 219900.0,
   "subtotal": 879600.0
  },
  {
   "id_detalle": 1209,
   "id_venta": 552,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1210,
   "id_venta": 553,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1211,
   "id_venta": 553,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1212,
   "id_venta": 553,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1213,
   "id_venta": 553,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1214,
   "id_venta": 553,
   "id_producto": 9,
   "cantidad": 2,
   "precio_unitario": 2599900.0,
   "subtotal": 5199800.0
  },
  {
   "id_detalle": 1215,
   "id_venta": 554,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1216,
   "id_venta": 555,
   "id_producto": 45,
   "cantidad": 3,
   "precio_unitario": 59900.0,
   "subtotal": 179700.0
  },
  {
   "id_detalle": 1217,
   "id_venta": 555,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1218,
   "id_venta": 555,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1219,
   "id_venta": 556,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 1220,
   "id_venta": 556,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 53910.0,
   "subtotal": 53910.0
  },
  {
   "id_detalle": 1221,
   "id_venta": 557,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1222,
   "id_venta": 557,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1799910.0,
   "subtotal": 3599820.0
  },
  {
   "id_detalle": 1223,
   "id_venta": 557,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1224,
   "id_venta": 558,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1225,
   "id_venta": 559,
   "id_producto": 39,
   "cantidad": 4,
   "precio_unitario": 749900.0,
   "subtotal": 2999600.0
  },
  {
   "id_detalle": 1226,
   "id_venta": 560,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1227,
   "id_venta": 560,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 1228,
   "id_venta": 560,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1229,
   "id_venta": 561,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2339910.0,
   "subtotal": 2339910.0
  },
  {
   "id_detalle": 1230,
   "id_venta": 562,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1231,
   "id_venta": 562,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 1232,
   "id_venta": 563,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1233,
   "id_venta": 564,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1234,
   "id_venta": 564,
   "id_producto": 43,
   "cantidad": 4,
   "precio_unitario": 329900.0,
   "subtotal": 1319600.0
  },
  {
   "id_detalle": 1235,
   "id_venta": 565,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1236,
   "id_venta": 565,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1237,
   "id_venta": 566,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1238,
   "id_venta": 566,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1239,
   "id_venta": 567,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1240,
   "id_venta": 567,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1241,
   "id_venta": 567,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1242,
   "id_venta": 568,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1243,
   "id_venta": 570,
   "id_producto": 37,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 1244,
   "id_venta": 571,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 1245,
   "id_venta": 571,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1246,
   "id_venta": 571,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1247,
   "id_venta": 572,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1248,
   "id_venta": 572,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1249,
   "id_venta": 572,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1250,
   "id_venta": 573,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 1251,
   "id_venta": 573,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 1252,
   "id_venta": 573,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1253,
   "id_venta": 574,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 1254,
   "id_venta": 574,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 1255,
   "id_venta": 574,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1256,
   "id_venta": 574,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1257,
   "id_venta": 575,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1258,
   "id_venta": 575,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1259,
   "id_venta": 576,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1260,
   "id_venta": 576,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1261,
   "id_venta": 576,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1262,
   "id_venta": 576,
   "id_producto": 31,
   "cantidad": 4,
   "precio_unitario": 899900.0,
   "subtotal": 3599600.0
  },
  {
   "id_detalle": 1263,
   "id_venta": 577,
   "id_producto": 1,
   "cantidad": 3,
   "precio_unitario": 2199900.0,
   "subtotal": 6599700.0
  },
  {
   "id_detalle": 1264,
   "id_venta": 577,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1265,
   "id_venta": 578,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1266,
   "id_venta": 578,
   "id_producto": 31,
   "cantidad": 3,
   "precio_unitario": 899900.0,
   "subtotal": 2699700.0
  },
  {
   "id_detalle": 1267,
   "id_venta": 578,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1268,
   "id_venta": 579,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1269,
   "id_venta": 580,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1270,
   "id_venta": 580,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1271,
   "id_venta": 581,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1272,
   "id_venta": 582,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 1273,
   "id_venta": 582,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1274,
   "id_venta": 582,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1275,
   "id_venta": 583,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 449910.0,
   "subtotal": 449910.0
  },
  {
   "id_detalle": 1276,
   "id_venta": 583,
   "id_producto": 41,
   "cantidad": 5,
   "precio_unitario": 199900.0,
   "subtotal": 999500.0
  },
  {
   "id_detalle": 1277,
   "id_venta": 583,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1278,
   "id_venta": 583,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 1279,
   "id_venta": 583,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1280,
   "id_venta": 584,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1281,
   "id_venta": 585,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1282,
   "id_venta": 586,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1283,
   "id_venta": 586,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1284,
   "id_venta": 586,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 242910.0,
   "subtotal": 242910.0
  },
  {
   "id_detalle": 1285,
   "id_venta": 586,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1286,
   "id_venta": 587,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1287,
   "id_venta": 587,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1288,
   "id_venta": 587,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1289,
   "id_venta": 587,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1290,
   "id_venta": 588,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1291,
   "id_venta": 588,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1292,
   "id_venta": 588,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1293,
   "id_venta": 588,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1294,
   "id_venta": 589,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 35910.0,
   "subtotal": 35910.0
  },
  {
   "id_detalle": 1295,
   "id_venta": 589,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1296,
   "id_venta": 589,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1297,
   "id_venta": 590,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1298,
   "id_venta": 591,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 674910.0,
   "subtotal": 674910.0
  },
  {
   "id_detalle": 1299,
   "id_venta": 592,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1300,
   "id_venta": 593,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 1301,
   "id_venta": 593,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1302,
   "id_venta": 593,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1303,
   "id_venta": 593,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1304,
   "id_venta": 594,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1305,
   "id_venta": 594,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 1306,
   "id_venta": 595,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1307,
   "id_venta": 595,
   "id_producto": 5,
   "cantidad": 3,
   "precio_unitario": 7499900.0,
   "subtotal": 22499700.0
  },
  {
   "id_detalle": 1308,
   "id_venta": 595,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1309,
   "id_venta": 596,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1310,
   "id_venta": 596,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1311,
   "id_venta": 596,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1312,
   "id_venta": 596,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1313,
   "id_venta": 597,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1314,
   "id_venta": 598,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1315,
   "id_venta": 599,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1316,
   "id_venta": 599,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1317,
   "id_venta": 600,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1318,
   "id_venta": 600,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1319,
   "id_venta": 601,
   "id_producto": 1,
   "cantidad": 3,
   "precio_unitario": 2199900.0,
   "subtotal": 6599700.0
  },
  {
   "id_detalle": 1320,
   "id_venta": 602,
   "id_producto": 10,
   "cantidad": 5,
   "precio_unitario": 1999900.0,
   "subtotal": 9999500.0
  },
  {
   "id_detalle": 1321,
   "id_venta": 602,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1322,
   "id_venta": 602,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1323,
   "id_venta": 603,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1324,
   "id_venta": 603,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1325,
   "id_venta": 604,
   "id_producto": 2,
   "cantidad": 3,
   "precio_unitario": 2519910.0,
   "subtotal": 7559730.0
  },
  {
   "id_detalle": 1326,
   "id_venta": 604,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1327,
   "id_venta": 604,
   "id_producto": 36,
   "cantidad": 3,
   "precio_unitario": 79900.0,
   "subtotal": 239700.0
  },
  {
   "id_detalle": 1328,
   "id_venta": 604,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1329,
   "id_venta": 604,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2599900.0,
   "subtotal": 7799700.0
  },
  {
   "id_detalle": 1330,
   "id_venta": 605,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1331,
   "id_venta": 606,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1799910.0,
   "subtotal": 1799910.0
  },
  {
   "id_detalle": 1332,
   "id_venta": 607,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1333,
   "id_venta": 608,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1334,
   "id_venta": 609,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 440910.0,
   "subtotal": 440910.0
  },
  {
   "id_detalle": 1335,
   "id_venta": 609,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1336,
   "id_venta": 609,
   "id_producto": 9,
   "cantidad": 5,
   "precio_unitario": 2599900.0,
   "subtotal": 12999500.0
  },
  {
   "id_detalle": 1337,
   "id_venta": 609,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1338,
   "id_venta": 609,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1339,
   "id_venta": 610,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1340,
   "id_venta": 610,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1341,
   "id_venta": 611,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1342,
   "id_venta": 611,
   "id_producto": 3,
   "cantidad": 5,
   "precio_unitario": 3099900.0,
   "subtotal": 15499500.0
  },
  {
   "id_detalle": 1343,
   "id_venta": 611,
   "id_producto": 31,
   "cantidad": 4,
   "precio_unitario": 899900.0,
   "subtotal": 3599600.0
  },
  {
   "id_detalle": 1344,
   "id_venta": 611,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1345,
   "id_venta": 611,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1346,
   "id_venta": 612,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1347,
   "id_venta": 612,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1348,
   "id_venta": 612,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1349,
   "id_venta": 613,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 1350,
   "id_venta": 613,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1351,
   "id_venta": 614,
   "id_producto": 41,
   "cantidad": 5,
   "precio_unitario": 179910.0,
   "subtotal": 899550.0
  },
  {
   "id_detalle": 1352,
   "id_venta": 615,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1353,
   "id_venta": 616,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1354,
   "id_venta": 616,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1355,
   "id_venta": 616,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 1356,
   "id_venta": 616,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1357,
   "id_venta": 617,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1358,
   "id_venta": 617,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3149910.0,
   "subtotal": 6299820.0
  },
  {
   "id_detalle": 1359,
   "id_venta": 618,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1360,
   "id_venta": 618,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1361,
   "id_venta": 619,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1362,
   "id_venta": 620,
   "id_producto": 24,
   "cantidad": 5,
   "precio_unitario": 109900.0,
   "subtotal": 549500.0
  },
  {
   "id_detalle": 1363,
   "id_venta": 620,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 1364,
   "id_venta": 621,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1365,
   "id_venta": 622,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1366,
   "id_venta": 623,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1367,
   "id_venta": 624,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1368,
   "id_venta": 624,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1369,
   "id_venta": 625,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1370,
   "id_venta": 625,
   "id_producto": 11,
   "cantidad": 4,
   "precio_unitario": 9999900.0,
   "subtotal": 39999600.0
  },
  {
   "id_detalle": 1371,
   "id_venta": 625,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 674910.0,
   "subtotal": 674910.0
  },
  {
   "id_detalle": 1372,
   "id_venta": 626,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1373,
   "id_venta": 626,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1374,
   "id_venta": 627,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1375,
   "id_venta": 627,
   "id_producto": 45,
   "cantidad": 3,
   "precio_unitario": 59900.0,
   "subtotal": 179700.0
  },
  {
   "id_detalle": 1376,
   "id_venta": 628,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1377,
   "id_venta": 629,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 1378,
   "id_venta": 629,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1379,
   "id_venta": 629,
   "id_producto": 30,
   "cantidad": 4,
   "precio_unitario": 1199900.0,
   "subtotal": 4799600.0
  },
  {
   "id_detalle": 1380,
   "id_venta": 629,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1381,
   "id_venta": 630,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1382,
   "id_venta": 631,
   "id_producto": 37,
   "cantidad": 4,
   "precio_unitario": 199900.0,
   "subtotal": 799600.0
  },
  {
   "id_detalle": 1383,
   "id_venta": 631,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1384,
   "id_venta": 631,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1385,
   "id_venta": 632,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1386,
   "id_venta": 632,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 71910.0,
   "subtotal": 71910.0
  },
  {
   "id_detalle": 1387,
   "id_venta": 633,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1388,
   "id_venta": 633,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 1389,
   "id_venta": 634,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1390,
   "id_venta": 635,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1391,
   "id_venta": 636,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1392,
   "id_venta": 637,
   "id_producto": 8,
   "cantidad": 5,
   "precio_unitario": 4799900.0,
   "subtotal": 23999500.0
  },
  {
   "id_detalle": 1393,
   "id_venta": 637,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1394,
   "id_venta": 637,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1395,
   "id_venta": 637,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 1396,
   "id_venta": 638,
   "id_producto": 45,
   "cantidad": 4,
   "precio_unitario": 59900.0,
   "subtotal": 239600.0
  },
  {
   "id_detalle": 1397,
   "id_venta": 639,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1398,
   "id_venta": 639,
   "id_producto": 17,
   "cantidad": 4,
   "precio_unitario": 1099900.0,
   "subtotal": 4399600.0
  },
  {
   "id_detalle": 1399,
   "id_venta": 639,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1400,
   "id_venta": 639,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1401,
   "id_venta": 640,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1402,
   "id_venta": 640,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1403,
   "id_venta": 641,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1404,
   "id_venta": 641,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1405,
   "id_venta": 642,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1406,
   "id_venta": 643,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1407,
   "id_venta": 643,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1408,
   "id_venta": 644,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1409,
   "id_venta": 644,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 1410,
   "id_venta": 645,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 2789910.0,
   "subtotal": 2789910.0
  },
  {
   "id_detalle": 1411,
   "id_venta": 645,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1412,
   "id_venta": 645,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1413,
   "id_venta": 645,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1414,
   "id_venta": 646,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1415,
   "id_venta": 646,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1416,
   "id_venta": 646,
   "id_producto": 40,
   "cantidad": 3,
   "precio_unitario": 1899900.0,
   "subtotal": 5699700.0
  },
  {
   "id_detalle": 1417,
   "id_venta": 646,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3599910.0,
   "subtotal": 3599910.0
  },
  {
   "id_detalle": 1418,
   "id_venta": 646,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1419,
   "id_venta": 647,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1420,
   "id_venta": 648,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1421,
   "id_venta": 648,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1422,
   "id_venta": 649,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 1423,
   "id_venta": 650,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1424,
   "id_venta": 650,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1425,
   "id_venta": 650,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1426,
   "id_venta": 651,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1427,
   "id_venta": 651,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1428,
   "id_venta": 651,
   "id_producto": 13,
   "cantidad": 3,
   "precio_unitario": 549900.0,
   "subtotal": 1649700.0
  },
  {
   "id_detalle": 1429,
   "id_venta": 651,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1430,
   "id_venta": 651,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1431,
   "id_venta": 652,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1432,
   "id_venta": 652,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1433,
   "id_venta": 653,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1434,
   "id_venta": 654,
   "id_producto": 18,
   "cantidad": 3,
   "precio_unitario": 189900.0,
   "subtotal": 569700.0
  },
  {
   "id_detalle": 1435,
   "id_venta": 654,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1436,
   "id_venta": 655,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 107910.0,
   "subtotal": 107910.0
  },
  {
   "id_detalle": 1437,
   "id_venta": 655,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1438,
   "id_venta": 656,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1079910.0,
   "subtotal": 1079910.0
  },
  {
   "id_detalle": 1439,
   "id_venta": 657,
   "id_producto": 23,
   "cantidad": 4,
   "precio_unitario": 49900.0,
   "subtotal": 199600.0
  },
  {
   "id_detalle": 1440,
   "id_venta": 658,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1441,
   "id_venta": 659,
   "id_producto": 20,
   "cantidad": 3,
   "precio_unitario": 129900.0,
   "subtotal": 389700.0
  },
  {
   "id_detalle": 1442,
   "id_venta": 659,
   "id_producto": 46,
   "cantidad": 3,
   "precio_unitario": 119900.0,
   "subtotal": 359700.0
  },
  {
   "id_detalle": 1443,
   "id_venta": 659,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1444,
   "id_venta": 660,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1445,
   "id_venta": 662,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 80910.0,
   "subtotal": 80910.0
  },
  {
   "id_detalle": 1446,
   "id_venta": 662,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1447,
   "id_venta": 664,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 143910.0,
   "subtotal": 143910.0
  },
  {
   "id_detalle": 1448,
   "id_venta": 665,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1449,
   "id_venta": 666,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1450,
   "id_venta": 666,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1451,
   "id_venta": 667,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1452,
   "id_venta": 667,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1453,
   "id_venta": 668,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1454,
   "id_venta": 668,
   "id_producto": 34,
   "cantidad": 4,
   "precio_unitario": 489900.0,
   "subtotal": 1959600.0
  },
  {
   "id_detalle": 1455,
   "id_venta": 669,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 1456,
   "id_venta": 669,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1457,
   "id_venta": 669,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1458,
   "id_venta": 670,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 1459,
   "id_venta": 670,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3149910.0,
   "subtotal": 3149910.0
  },
  {
   "id_detalle": 1460,
   "id_venta": 670,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1461,
   "id_venta": 670,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 1462,
   "id_venta": 671,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1463,
   "id_venta": 671,
   "id_producto": 15,
   "cantidad": 5,
   "precio_unitario": 377910.0,
   "subtotal": 1889550.0
  },
  {
   "id_detalle": 1464,
   "id_venta": 671,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1465,
   "id_venta": 671,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 1466,
   "id_venta": 671,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 1467,
   "id_venta": 672,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1468,
   "id_venta": 673,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1469,
   "id_venta": 673,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1470,
   "id_venta": 674,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1471,
   "id_venta": 674,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1472,
   "id_venta": 675,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1473,
   "id_venta": 675,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1474,
   "id_venta": 676,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1475,
   "id_venta": 677,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1476,
   "id_venta": 678,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1709910.0,
   "subtotal": 3419820.0
  },
  {
   "id_detalle": 1477,
   "id_venta": 679,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 1478,
   "id_venta": 680,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4319910.0,
   "subtotal": 8639820.0
  },
  {
   "id_detalle": 1479,
   "id_venta": 680,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 1480,
   "id_venta": 681,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1481,
   "id_venta": 682,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 1482,
   "id_venta": 683,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 1483,
   "id_venta": 683,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1484,
   "id_venta": 683,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1485,
   "id_venta": 684,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3599910.0,
   "subtotal": 3599910.0
  },
  {
   "id_detalle": 1486,
   "id_venta": 684,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4319910.0,
   "subtotal": 4319910.0
  },
  {
   "id_detalle": 1487,
   "id_venta": 685,
   "id_producto": 16,
   "cantidad": 4,
   "precio_unitario": 1299900.0,
   "subtotal": 5199600.0
  },
  {
   "id_detalle": 1488,
   "id_venta": 685,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 440910.0,
   "subtotal": 440910.0
  },
  {
   "id_detalle": 1489,
   "id_venta": 686,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 1490,
   "id_venta": 686,
   "id_producto": 9,
   "cantidad": 2,
   "precio_unitario": 2599900.0,
   "subtotal": 5199800.0
  },
  {
   "id_detalle": 1491,
   "id_venta": 686,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1492,
   "id_venta": 686,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 1493,
   "id_venta": 687,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1494,
   "id_venta": 687,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 1495,
   "id_venta": 688,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1496,
   "id_venta": 689,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1497,
   "id_venta": 689,
   "id_producto": 45,
   "cantidad": 3,
   "precio_unitario": 59900.0,
   "subtotal": 179700.0
  },
  {
   "id_detalle": 1498,
   "id_venta": 689,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1499,
   "id_venta": 690,
   "id_producto": 37,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 1500,
   "id_venta": 690,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 2789910.0,
   "subtotal": 2789910.0
  },
  {
   "id_detalle": 1501,
   "id_venta": 690,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1502,
   "id_venta": 691,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1503,
   "id_venta": 691,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1504,
   "id_venta": 691,
   "id_producto": 35,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 1505,
   "id_venta": 692,
   "id_producto": 4,
   "cantidad": 3,
   "precio_unitario": 3499900.0,
   "subtotal": 10499700.0
  },
  {
   "id_detalle": 1506,
   "id_venta": 692,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1507,
   "id_venta": 693,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 1508,
   "id_venta": 693,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1509,
   "id_venta": 693,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1169910.0,
   "subtotal": 1169910.0
  },
  {
   "id_detalle": 1510,
   "id_venta": 694,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1511,
   "id_venta": 694,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 989910.0,
   "subtotal": 989910.0
  },
  {
   "id_detalle": 1512,
   "id_venta": 694,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1513,
   "id_venta": 694,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 1514,
   "id_venta": 695,
   "id_producto": 28,
   "cantidad": 3,
   "precio_unitario": 329900.0,
   "subtotal": 989700.0
  },
  {
   "id_detalle": 1515,
   "id_venta": 695,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1516,
   "id_venta": 696,
   "id_producto": 9,
   "cantidad": 4,
   "precio_unitario": 2339910.0,
   "subtotal": 9359640.0
  },
  {
   "id_detalle": 1517,
   "id_venta": 696,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1518,
   "id_venta": 696,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1519,
   "id_venta": 696,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1520,
   "id_venta": 697,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 2969910.0,
   "subtotal": 2969910.0
  },
  {
   "id_detalle": 1521,
   "id_venta": 698,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1522,
   "id_venta": 698,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1523,
   "id_venta": 698,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1524,
   "id_venta": 698,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1525,
   "id_venta": 699,
   "id_producto": 46,
   "cantidad": 5,
   "precio_unitario": 119900.0,
   "subtotal": 599500.0
  },
  {
   "id_detalle": 1526,
   "id_venta": 700,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1527,
   "id_venta": 700,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1528,
   "id_venta": 701,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1529,
   "id_venta": 701,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1530,
   "id_venta": 701,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1531,
   "id_venta": 701,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1532,
   "id_venta": 701,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 1533,
   "id_venta": 702,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1534,
   "id_venta": 702,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1535,
   "id_venta": 703,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1536,
   "id_venta": 705,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1537,
   "id_venta": 705,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1538,
   "id_venta": 705,
   "id_producto": 29,
   "cantidad": 3,
   "precio_unitario": 1099900.0,
   "subtotal": 3299700.0
  },
  {
   "id_detalle": 1539,
   "id_venta": 706,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1540,
   "id_venta": 706,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1541,
   "id_venta": 707,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 2789910.0,
   "subtotal": 5579820.0
  },
  {
   "id_detalle": 1542,
   "id_venta": 708,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1543,
   "id_venta": 708,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 1544,
   "id_venta": 709,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1545,
   "id_venta": 709,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1546,
   "id_venta": 709,
   "id_producto": 49,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 1547,
   "id_venta": 710,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1548,
   "id_venta": 711,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1549,
   "id_venta": 711,
   "id_producto": 19,
   "cantidad": 4,
   "precio_unitario": 143910.0,
   "subtotal": 575640.0
  },
  {
   "id_detalle": 1550,
   "id_venta": 711,
   "id_producto": 21,
   "cantidad": 4,
   "precio_unitario": 419900.0,
   "subtotal": 1679600.0
  },
  {
   "id_detalle": 1551,
   "id_venta": 712,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1552,
   "id_venta": 713,
   "id_producto": 2,
   "cantidad": 4,
   "precio_unitario": 2799900.0,
   "subtotal": 11199600.0
  },
  {
   "id_detalle": 1553,
   "id_venta": 713,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 674910.0,
   "subtotal": 1349820.0
  },
  {
   "id_detalle": 1554,
   "id_venta": 713,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 2789910.0,
   "subtotal": 5579820.0
  },
  {
   "id_detalle": 1555,
   "id_venta": 714,
   "id_producto": 46,
   "cantidad": 3,
   "precio_unitario": 119900.0,
   "subtotal": 359700.0
  },
  {
   "id_detalle": 1556,
   "id_venta": 715,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1557,
   "id_venta": 716,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1558,
   "id_venta": 716,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 1559,
   "id_venta": 717,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1560,
   "id_venta": 718,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1561,
   "id_venta": 719,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1562,
   "id_venta": 719,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 1563,
   "id_venta": 720,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1564,
   "id_venta": 720,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1565,
   "id_venta": 720,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1566,
   "id_venta": 720,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1567,
   "id_venta": 721,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1568,
   "id_venta": 722,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 377910.0,
   "subtotal": 755820.0
  },
  {
   "id_detalle": 1569,
   "id_venta": 722,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1570,
   "id_venta": 723,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1571,
   "id_venta": 723,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1572,
   "id_venta": 724,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1573,
   "id_venta": 724,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1574,
   "id_venta": 725,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1575,
   "id_venta": 725,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 1576,
   "id_venta": 725,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1577,
   "id_venta": 726,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1578,
   "id_venta": 726,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1579,
   "id_venta": 726,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 1580,
   "id_venta": 727,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1581,
   "id_venta": 727,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1582,
   "id_venta": 727,
   "id_producto": 25,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1583,
   "id_venta": 727,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 143910.0,
   "subtotal": 143910.0
  },
  {
   "id_detalle": 1584,
   "id_venta": 727,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1585,
   "id_venta": 729,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3599910.0,
   "subtotal": 3599910.0
  },
  {
   "id_detalle": 1586,
   "id_venta": 729,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1587,
   "id_venta": 729,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1588,
   "id_venta": 729,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 674910.0,
   "subtotal": 1349820.0
  },
  {
   "id_detalle": 1589,
   "id_venta": 729,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1590,
   "id_venta": 730,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1591,
   "id_venta": 730,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1592,
   "id_venta": 731,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1593,
   "id_venta": 732,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2599900.0,
   "subtotal": 7799700.0
  },
  {
   "id_detalle": 1594,
   "id_venta": 732,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1595,
   "id_venta": 733,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1596,
   "id_venta": 733,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1597,
   "id_venta": 733,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 109900.0,
   "subtotal": 329700.0
  },
  {
   "id_detalle": 1598,
   "id_venta": 734,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 116910.0,
   "subtotal": 116910.0
  },
  {
   "id_detalle": 1599,
   "id_venta": 734,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 1600,
   "id_venta": 734,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1601,
   "id_venta": 734,
   "id_producto": 7,
   "cantidad": 3,
   "precio_unitario": 3999900.0,
   "subtotal": 11999700.0
  },
  {
   "id_detalle": 1602,
   "id_venta": 734,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1603,
   "id_venta": 735,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1604,
   "id_venta": 735,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1605,
   "id_venta": 736,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1606,
   "id_venta": 737,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 2199900.0,
   "subtotal": 2199900.0
  },
  {
   "id_detalle": 1607,
   "id_venta": 738,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1608,
   "id_venta": 738,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1609,
   "id_venta": 739,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 1610,
   "id_venta": 739,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1611,
   "id_venta": 739,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1612,
   "id_venta": 740,
   "id_producto": 25,
   "cantidad": 5,
   "precio_unitario": 219900.0,
   "subtotal": 1099500.0
  },
  {
   "id_detalle": 1613,
   "id_venta": 740,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1614,
   "id_venta": 740,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1615,
   "id_venta": 740,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1616,
   "id_venta": 741,
   "id_producto": 18,
   "cantidad": 5,
   "precio_unitario": 189900.0,
   "subtotal": 949500.0
  },
  {
   "id_detalle": 1617,
   "id_venta": 741,
   "id_producto": 41,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 1618,
   "id_venta": 741,
   "id_producto": 4,
   "cantidad": 5,
   "precio_unitario": 3499900.0,
   "subtotal": 17499500.0
  },
  {
   "id_detalle": 1619,
   "id_venta": 742,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1620,
   "id_venta": 743,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1621,
   "id_venta": 743,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1622,
   "id_venta": 743,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1623,
   "id_venta": 743,
   "id_producto": 40,
   "cantidad": 5,
   "precio_unitario": 1899900.0,
   "subtotal": 9499500.0
  },
  {
   "id_detalle": 1624,
   "id_venta": 744,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1625,
   "id_venta": 744,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1626,
   "id_venta": 744,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1627,
   "id_venta": 745,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1628,
   "id_venta": 745,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2249910.0,
   "subtotal": 2249910.0
  },
  {
   "id_detalle": 1629,
   "id_venta": 746,
   "id_producto": 6,
   "cantidad": 4,
   "precio_unitario": 2499900.0,
   "subtotal": 9999600.0
  },
  {
   "id_detalle": 1630,
   "id_venta": 746,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1631,
   "id_venta": 747,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1632,
   "id_venta": 748,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1633,
   "id_venta": 749,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1634,
   "id_venta": 749,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1635,
   "id_venta": 750,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1636,
   "id_venta": 750,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1637,
   "id_venta": 751,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1638,
   "id_venta": 752,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 1639,
   "id_venta": 752,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1640,
   "id_venta": 753,
   "id_producto": 50,
   "cantidad": 4,
   "precio_unitario": 14900.0,
   "subtotal": 59600.0
  },
  {
   "id_detalle": 1641,
   "id_venta": 753,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1642,
   "id_venta": 754,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1643,
   "id_venta": 754,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 1644,
   "id_venta": 754,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1645,
   "id_venta": 754,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1646,
   "id_venta": 754,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1647,
   "id_venta": 755,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1648,
   "id_venta": 755,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1649,
   "id_venta": 756,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1650,
   "id_venta": 756,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1651,
   "id_venta": 756,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1652,
   "id_venta": 757,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1653,
   "id_venta": 757,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1654,
   "id_venta": 758,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1655,
   "id_venta": 758,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1656,
   "id_venta": 759,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1657,
   "id_venta": 759,
   "id_producto": 44,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 1658,
   "id_venta": 760,
   "id_producto": 24,
   "cantidad": 5,
   "precio_unitario": 109900.0,
   "subtotal": 549500.0
  },
  {
   "id_detalle": 1659,
   "id_venta": 760,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1660,
   "id_venta": 760,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1661,
   "id_venta": 761,
   "id_producto": 30,
   "cantidad": 2,
   "precio_unitario": 1199900.0,
   "subtotal": 2399800.0
  },
  {
   "id_detalle": 1662,
   "id_venta": 761,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1663,
   "id_venta": 761,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 1664,
   "id_venta": 761,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1665,
   "id_venta": 762,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1666,
   "id_venta": 762,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1667,
   "id_venta": 762,
   "id_producto": 6,
   "cantidad": 3,
   "precio_unitario": 2499900.0,
   "subtotal": 7499700.0
  },
  {
   "id_detalle": 1668,
   "id_venta": 763,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1669,
   "id_venta": 763,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1670,
   "id_venta": 765,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 1671,
   "id_venta": 765,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1672,
   "id_venta": 766,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1673,
   "id_venta": 767,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1674,
   "id_venta": 768,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1675,
   "id_venta": 769,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1676,
   "id_venta": 769,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1677,
   "id_venta": 769,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1678,
   "id_venta": 769,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 1679,
   "id_venta": 769,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1680,
   "id_venta": 770,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1681,
   "id_venta": 770,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1682,
   "id_venta": 771,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1683,
   "id_venta": 772,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1684,
   "id_venta": 773,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1685,
   "id_venta": 773,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1686,
   "id_venta": 774,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1687,
   "id_venta": 774,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1688,
   "id_venta": 774,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1689,
   "id_venta": 774,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1690,
   "id_venta": 774,
   "id_producto": 25,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1691,
   "id_venta": 775,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1692,
   "id_venta": 775,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1693,
   "id_venta": 775,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1694,
   "id_venta": 776,
   "id_producto": 27,
   "cantidad": 4,
   "precio_unitario": 89900.0,
   "subtotal": 359600.0
  },
  {
   "id_detalle": 1695,
   "id_venta": 777,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1696,
   "id_venta": 777,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1697,
   "id_venta": 777,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1698,
   "id_venta": 778,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 1699,
   "id_venta": 779,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1700,
   "id_venta": 780,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1701,
   "id_venta": 781,
   "id_producto": 45,
   "cantidad": 2,
   "precio_unitario": 59900.0,
   "subtotal": 119800.0
  },
  {
   "id_detalle": 1702,
   "id_venta": 781,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1703,
   "id_venta": 781,
   "id_producto": 10,
   "cantidad": 3,
   "precio_unitario": 1999900.0,
   "subtotal": 5999700.0
  },
  {
   "id_detalle": 1704,
   "id_venta": 782,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1705,
   "id_venta": 782,
   "id_producto": 33,
   "cantidad": 3,
   "precio_unitario": 169900.0,
   "subtotal": 509700.0
  },
  {
   "id_detalle": 1706,
   "id_venta": 783,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1707,
   "id_venta": 784,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 1708,
   "id_venta": 784,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 1709,
   "id_venta": 784,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 242910.0,
   "subtotal": 242910.0
  },
  {
   "id_detalle": 1710,
   "id_venta": 785,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1711,
   "id_venta": 786,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1712,
   "id_venta": 787,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1713,
   "id_venta": 788,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 1714,
   "id_venta": 788,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1715,
   "id_venta": 789,
   "id_producto": 33,
   "cantidad": 4,
   "precio_unitario": 169900.0,
   "subtotal": 679600.0
  },
  {
   "id_detalle": 1716,
   "id_venta": 789,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 1717,
   "id_venta": 790,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 1718,
   "id_venta": 791,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1719,
   "id_venta": 791,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1720,
   "id_venta": 792,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1721,
   "id_venta": 793,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1722,
   "id_venta": 793,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1723,
   "id_venta": 794,
   "id_producto": 42,
   "cantidad": 5,
   "precio_unitario": 219900.0,
   "subtotal": 1099500.0
  },
  {
   "id_detalle": 1724,
   "id_venta": 794,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1725,
   "id_venta": 795,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 1726,
   "id_venta": 795,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1727,
   "id_venta": 796,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1728,
   "id_venta": 796,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 1729,
   "id_venta": 797,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1730,
   "id_venta": 797,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1731,
   "id_venta": 797,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 13410.0,
   "subtotal": 13410.0
  },
  {
   "id_detalle": 1732,
   "id_venta": 797,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1733,
   "id_venta": 798,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1734,
   "id_venta": 798,
   "id_producto": 21,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 1735,
   "id_venta": 798,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1736,
   "id_venta": 799,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1737,
   "id_venta": 799,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 1738,
   "id_venta": 800,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1739,
   "id_venta": 800,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1740,
   "id_venta": 801,
   "id_producto": 29,
   "cantidad": 3,
   "precio_unitario": 1099900.0,
   "subtotal": 3299700.0
  },
  {
   "id_detalle": 1741,
   "id_venta": 802,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1742,
   "id_venta": 802,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1743,
   "id_venta": 802,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1744,
   "id_venta": 802,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1745,
   "id_venta": 803,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1746,
   "id_venta": 804,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1747,
   "id_venta": 805,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1748,
   "id_venta": 805,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1749,
   "id_venta": 805,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 1750,
   "id_venta": 805,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1751,
   "id_venta": 806,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 1752,
   "id_venta": 806,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1753,
   "id_venta": 806,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1754,
   "id_venta": 807,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1755,
   "id_venta": 808,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1756,
   "id_venta": 808,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1757,
   "id_venta": 808,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1758,
   "id_venta": 809,
   "id_producto": 34,
   "cantidad": 4,
   "precio_unitario": 489900.0,
   "subtotal": 1959600.0
  },
  {
   "id_detalle": 1759,
   "id_venta": 810,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1760,
   "id_venta": 810,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1761,
   "id_venta": 811,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1762,
   "id_venta": 812,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 674910.0,
   "subtotal": 1349820.0
  },
  {
   "id_detalle": 1763,
   "id_venta": 813,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1764,
   "id_venta": 813,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1765,
   "id_venta": 813,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1766,
   "id_venta": 814,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1767,
   "id_venta": 815,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 1768,
   "id_venta": 815,
   "id_producto": 48,
   "cantidad": 5,
   "precio_unitario": 242910.0,
   "subtotal": 1214550.0
  },
  {
   "id_detalle": 1769,
   "id_venta": 815,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1770,
   "id_venta": 816,
   "id_producto": 37,
   "cantidad": 5,
   "precio_unitario": 199900.0,
   "subtotal": 999500.0
  },
  {
   "id_detalle": 1771,
   "id_venta": 816,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1772,
   "id_venta": 816,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1773,
   "id_venta": 817,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 1774,
   "id_venta": 817,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1775,
   "id_venta": 817,
   "id_producto": 49,
   "cantidad": 4,
   "precio_unitario": 49900.0,
   "subtotal": 199600.0
  },
  {
   "id_detalle": 1776,
   "id_venta": 818,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1777,
   "id_venta": 818,
   "id_producto": 33,
   "cantidad": 3,
   "precio_unitario": 169900.0,
   "subtotal": 509700.0
  },
  {
   "id_detalle": 1778,
   "id_venta": 819,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 1779,
   "id_venta": 820,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 1780,
   "id_venta": 820,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1781,
   "id_venta": 821,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1782,
   "id_venta": 821,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1783,
   "id_venta": 821,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1784,
   "id_venta": 821,
   "id_producto": 21,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 1785,
   "id_venta": 822,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1786,
   "id_venta": 822,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 1787,
   "id_venta": 822,
   "id_producto": 11,
   "cantidad": 4,
   "precio_unitario": 9999900.0,
   "subtotal": 39999600.0
  },
  {
   "id_detalle": 1788,
   "id_venta": 822,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1789,
   "id_venta": 822,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1790,
   "id_venta": 823,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1791,
   "id_venta": 824,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1792,
   "id_venta": 824,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 1793,
   "id_venta": 824,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1794,
   "id_venta": 825,
   "id_producto": 28,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1795,
   "id_venta": 825,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1796,
   "id_venta": 825,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1797,
   "id_venta": 826,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1798,
   "id_venta": 827,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1799,
   "id_venta": 828,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1800,
   "id_venta": 828,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 1801,
   "id_venta": 829,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1802,
   "id_venta": 830,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1803,
   "id_venta": 831,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 1804,
   "id_venta": 831,
   "id_producto": 23,
   "cantidad": 3,
   "precio_unitario": 49900.0,
   "subtotal": 149700.0
  },
  {
   "id_detalle": 1805,
   "id_venta": 831,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 1806,
   "id_venta": 832,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1807,
   "id_venta": 833,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 1808,
   "id_venta": 833,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1809,
   "id_venta": 834,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1810,
   "id_venta": 834,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1811,
   "id_venta": 834,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1812,
   "id_venta": 834,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1813,
   "id_venta": 835,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1814,
   "id_venta": 835,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1815,
   "id_venta": 836,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 1816,
   "id_venta": 836,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 1817,
   "id_venta": 837,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1818,
   "id_venta": 838,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1819,
   "id_venta": 838,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1820,
   "id_venta": 838,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1821,
   "id_venta": 839,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1822,
   "id_venta": 839,
   "id_producto": 2,
   "cantidad": 3,
   "precio_unitario": 2799900.0,
   "subtotal": 8399700.0
  },
  {
   "id_detalle": 1823,
   "id_venta": 839,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 71910.0,
   "subtotal": 143820.0
  },
  {
   "id_detalle": 1824,
   "id_venta": 839,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1825,
   "id_venta": 839,
   "id_producto": 42,
   "cantidad": 4,
   "precio_unitario": 219900.0,
   "subtotal": 879600.0
  },
  {
   "id_detalle": 1826,
   "id_venta": 840,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1827,
   "id_venta": 841,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 1828,
   "id_venta": 841,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 1829,
   "id_venta": 842,
   "id_producto": 7,
   "cantidad": 4,
   "precio_unitario": 3999900.0,
   "subtotal": 15999600.0
  },
  {
   "id_detalle": 1830,
   "id_venta": 843,
   "id_producto": 46,
   "cantidad": 3,
   "precio_unitario": 119900.0,
   "subtotal": 359700.0
  },
  {
   "id_detalle": 1831,
   "id_venta": 843,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1832,
   "id_venta": 844,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3149910.0,
   "subtotal": 3149910.0
  },
  {
   "id_detalle": 1833,
   "id_venta": 844,
   "id_producto": 36,
   "cantidad": 5,
   "precio_unitario": 71910.0,
   "subtotal": 359550.0
  },
  {
   "id_detalle": 1834,
   "id_venta": 844,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1835,
   "id_venta": 844,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1836,
   "id_venta": 845,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1837,
   "id_venta": 845,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1838,
   "id_venta": 845,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1839,
   "id_venta": 845,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1840,
   "id_venta": 846,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 1841,
   "id_venta": 847,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 1842,
   "id_venta": 848,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1843,
   "id_venta": 848,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 1844,
   "id_venta": 848,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 1845,
   "id_venta": 849,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1846,
   "id_venta": 849,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1847,
   "id_venta": 850,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1848,
   "id_venta": 851,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1849,
   "id_venta": 851,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1850,
   "id_venta": 851,
   "id_producto": 28,
   "cantidad": 3,
   "precio_unitario": 296910.0,
   "subtotal": 890730.0
  },
  {
   "id_detalle": 1851,
   "id_venta": 851,
   "id_producto": 48,
   "cantidad": 4,
   "precio_unitario": 269900.0,
   "subtotal": 1079600.0
  },
  {
   "id_detalle": 1852,
   "id_venta": 851,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 152910.0,
   "subtotal": 305820.0
  },
  {
   "id_detalle": 1853,
   "id_venta": 852,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1854,
   "id_venta": 853,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 1855,
   "id_venta": 853,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 1856,
   "id_venta": 854,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1857,
   "id_venta": 855,
   "id_producto": 11,
   "cantidad": 3,
   "precio_unitario": 9999900.0,
   "subtotal": 29999700.0
  },
  {
   "id_detalle": 1858,
   "id_venta": 856,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1859,
   "id_venta": 857,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 1860,
   "id_venta": 857,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1861,
   "id_venta": 857,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1862,
   "id_venta": 857,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1863,
   "id_venta": 857,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 2789910.0,
   "subtotal": 2789910.0
  },
  {
   "id_detalle": 1864,
   "id_venta": 858,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1865,
   "id_venta": 858,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 1866,
   "id_venta": 858,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 44910.0,
   "subtotal": 44910.0
  },
  {
   "id_detalle": 1867,
   "id_venta": 858,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 1868,
   "id_venta": 859,
   "id_producto": 36,
   "cantidad": 4,
   "precio_unitario": 71910.0,
   "subtotal": 287640.0
  },
  {
   "id_detalle": 1869,
   "id_venta": 860,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1799910.0,
   "subtotal": 3599820.0
  },
  {
   "id_detalle": 1870,
   "id_venta": 860,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3599910.0,
   "subtotal": 3599910.0
  },
  {
   "id_detalle": 1871,
   "id_venta": 861,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 1872,
   "id_venta": 861,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 219900.0,
   "subtotal": 659700.0
  },
  {
   "id_detalle": 1873,
   "id_venta": 861,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1874,
   "id_venta": 861,
   "id_producto": 19,
   "cantidad": 5,
   "precio_unitario": 159900.0,
   "subtotal": 799500.0
  },
  {
   "id_detalle": 1875,
   "id_venta": 862,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1876,
   "id_venta": 862,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1877,
   "id_venta": 862,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 109900.0,
   "subtotal": 329700.0
  },
  {
   "id_detalle": 1878,
   "id_venta": 862,
   "id_producto": 48,
   "cantidad": 5,
   "precio_unitario": 269900.0,
   "subtotal": 1349500.0
  },
  {
   "id_detalle": 1879,
   "id_venta": 862,
   "id_producto": 2,
   "cantidad": 2,
   "precio_unitario": 2799900.0,
   "subtotal": 5599800.0
  },
  {
   "id_detalle": 1880,
   "id_venta": 863,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1881,
   "id_venta": 863,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1882,
   "id_venta": 863,
   "id_producto": 34,
   "cantidad": 3,
   "precio_unitario": 489900.0,
   "subtotal": 1469700.0
  },
  {
   "id_detalle": 1883,
   "id_venta": 864,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1884,
   "id_venta": 864,
   "id_producto": 42,
   "cantidad": 4,
   "precio_unitario": 219900.0,
   "subtotal": 879600.0
  },
  {
   "id_detalle": 1885,
   "id_venta": 865,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 1886,
   "id_venta": 865,
   "id_producto": 45,
   "cantidad": 5,
   "precio_unitario": 59900.0,
   "subtotal": 299500.0
  },
  {
   "id_detalle": 1887,
   "id_venta": 865,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1888,
   "id_venta": 865,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1889,
   "id_venta": 866,
   "id_producto": 34,
   "cantidad": 3,
   "precio_unitario": 489900.0,
   "subtotal": 1469700.0
  },
  {
   "id_detalle": 1890,
   "id_venta": 866,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 242910.0,
   "subtotal": 485820.0
  },
  {
   "id_detalle": 1891,
   "id_venta": 866,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1892,
   "id_venta": 868,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1893,
   "id_venta": 869,
   "id_producto": 16,
   "cantidad": 5,
   "precio_unitario": 1299900.0,
   "subtotal": 6499500.0
  },
  {
   "id_detalle": 1894,
   "id_venta": 870,
   "id_producto": 38,
   "cantidad": 4,
   "precio_unitario": 499900.0,
   "subtotal": 1999600.0
  },
  {
   "id_detalle": 1895,
   "id_venta": 870,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1896,
   "id_venta": 870,
   "id_producto": 24,
   "cantidad": 5,
   "precio_unitario": 109900.0,
   "subtotal": 549500.0
  },
  {
   "id_detalle": 1897,
   "id_venta": 871,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 1898,
   "id_venta": 871,
   "id_producto": 43,
   "cantidad": 4,
   "precio_unitario": 296910.0,
   "subtotal": 1187640.0
  },
  {
   "id_detalle": 1899,
   "id_venta": 871,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1900,
   "id_venta": 871,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1901,
   "id_venta": 872,
   "id_producto": 21,
   "cantidad": 3,
   "precio_unitario": 377910.0,
   "subtotal": 1133730.0
  },
  {
   "id_detalle": 1902,
   "id_venta": 873,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1903,
   "id_venta": 873,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 1904,
   "id_venta": 873,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1905,
   "id_venta": 874,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1906,
   "id_venta": 874,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1907,
   "id_venta": 874,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 107910.0,
   "subtotal": 107910.0
  },
  {
   "id_detalle": 1908,
   "id_venta": 874,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 1909,
   "id_venta": 875,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 1910,
   "id_venta": 876,
   "id_producto": 5,
   "cantidad": 4,
   "precio_unitario": 7499900.0,
   "subtotal": 29999600.0
  },
  {
   "id_detalle": 1911,
   "id_venta": 876,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 1912,
   "id_venta": 876,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 1913,
   "id_venta": 876,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1914,
   "id_venta": 877,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 1915,
   "id_venta": 877,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 1916,
   "id_venta": 878,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1917,
   "id_venta": 878,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 1918,
   "id_venta": 878,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1919,
   "id_venta": 878,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1920,
   "id_venta": 878,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1921,
   "id_venta": 879,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 35910.0,
   "subtotal": 71820.0
  },
  {
   "id_detalle": 1922,
   "id_venta": 879,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1923,
   "id_venta": 879,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1924,
   "id_venta": 880,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1925,
   "id_venta": 880,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1926,
   "id_venta": 880,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1927,
   "id_venta": 881,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1928,
   "id_venta": 881,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1929,
   "id_venta": 882,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1930,
   "id_venta": 883,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 1931,
   "id_venta": 884,
   "id_producto": 32,
   "cantidad": 4,
   "precio_unitario": 170910.0,
   "subtotal": 683640.0
  },
  {
   "id_detalle": 1932,
   "id_venta": 884,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 1933,
   "id_venta": 884,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1934,
   "id_venta": 884,
   "id_producto": 23,
   "cantidad": 4,
   "precio_unitario": 49900.0,
   "subtotal": 199600.0
  },
  {
   "id_detalle": 1935,
   "id_venta": 885,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1936,
   "id_venta": 885,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 1937,
   "id_venta": 886,
   "id_producto": 15,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 1938,
   "id_venta": 887,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1939,
   "id_venta": 888,
   "id_producto": 7,
   "cantidad": 2,
   "precio_unitario": 3999900.0,
   "subtotal": 7999800.0
  },
  {
   "id_detalle": 1940,
   "id_venta": 888,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1941,
   "id_venta": 889,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1942,
   "id_venta": 890,
   "id_producto": 21,
   "cantidad": 3,
   "precio_unitario": 419900.0,
   "subtotal": 1259700.0
  },
  {
   "id_detalle": 1943,
   "id_venta": 890,
   "id_producto": 39,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1944,
   "id_venta": 891,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1945,
   "id_venta": 891,
   "id_producto": 1,
   "cantidad": 1,
   "precio_unitario": 1979910.0,
   "subtotal": 1979910.0
  },
  {
   "id_detalle": 1946,
   "id_venta": 892,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 1947,
   "id_venta": 892,
   "id_producto": 39,
   "cantidad": 4,
   "precio_unitario": 749900.0,
   "subtotal": 2999600.0
  },
  {
   "id_detalle": 1948,
   "id_venta": 893,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1949,
   "id_venta": 894,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1950,
   "id_venta": 894,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 1951,
   "id_venta": 894,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 1952,
   "id_venta": 895,
   "id_producto": 24,
   "cantidad": 5,
   "precio_unitario": 109900.0,
   "subtotal": 549500.0
  },
  {
   "id_detalle": 1953,
   "id_venta": 896,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 1954,
   "id_venta": 896,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1955,
   "id_venta": 897,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 1956,
   "id_venta": 898,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 1957,
   "id_venta": 898,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 1958,
   "id_venta": 898,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1959,
   "id_venta": 899,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 1960,
   "id_venta": 899,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 1961,
   "id_venta": 899,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 1962,
   "id_venta": 900,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 35910.0,
   "subtotal": 35910.0
  },
  {
   "id_detalle": 1963,
   "id_venta": 900,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 1964,
   "id_venta": 901,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 1965,
   "id_venta": 901,
   "id_producto": 30,
   "cantidad": 3,
   "precio_unitario": 1199900.0,
   "subtotal": 3599700.0
  },
  {
   "id_detalle": 1966,
   "id_venta": 901,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3149910.0,
   "subtotal": 3149910.0
  },
  {
   "id_detalle": 1967,
   "id_venta": 902,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1968,
   "id_venta": 902,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 1969,
   "id_venta": 903,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 1970,
   "id_venta": 903,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 1971,
   "id_venta": 903,
   "id_producto": 29,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 1972,
   "id_venta": 903,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 1973,
   "id_venta": 904,
   "id_producto": 14,
   "cantidad": 4,
   "precio_unitario": 749900.0,
   "subtotal": 2999600.0
  },
  {
   "id_detalle": 1974,
   "id_venta": 904,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 1975,
   "id_venta": 904,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 1976,
   "id_venta": 904,
   "id_producto": 48,
   "cantidad": 2,
   "precio_unitario": 269900.0,
   "subtotal": 539800.0
  },
  {
   "id_detalle": 1977,
   "id_venta": 905,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 1978,
   "id_venta": 906,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 1979,
   "id_venta": 906,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 170910.0,
   "subtotal": 341820.0
  },
  {
   "id_detalle": 1980,
   "id_venta": 906,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1981,
   "id_venta": 907,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 1982,
   "id_venta": 907,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 1983,
   "id_venta": 907,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 1984,
   "id_venta": 907,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 1985,
   "id_venta": 907,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 1986,
   "id_venta": 908,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1987,
   "id_venta": 909,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 1988,
   "id_venta": 909,
   "id_producto": 11,
   "cantidad": 5,
   "precio_unitario": 9999900.0,
   "subtotal": 49999500.0
  },
  {
   "id_detalle": 1989,
   "id_venta": 909,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 1990,
   "id_venta": 910,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 2789910.0,
   "subtotal": 2789910.0
  },
  {
   "id_detalle": 1991,
   "id_venta": 910,
   "id_producto": 34,
   "cantidad": 4,
   "precio_unitario": 489900.0,
   "subtotal": 1959600.0
  },
  {
   "id_detalle": 1992,
   "id_venta": 911,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 1993,
   "id_venta": 911,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 1994,
   "id_venta": 912,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 152910.0,
   "subtotal": 152910.0
  },
  {
   "id_detalle": 1995,
   "id_venta": 912,
   "id_producto": 7,
   "cantidad": 4,
   "precio_unitario": 3999900.0,
   "subtotal": 15999600.0
  },
  {
   "id_detalle": 1996,
   "id_venta": 912,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 1997,
   "id_venta": 913,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 1998,
   "id_venta": 914,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 809910.0,
   "subtotal": 1619820.0
  },
  {
   "id_detalle": 1999,
   "id_venta": 914,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 2000,
   "id_venta": 915,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 2001,
   "id_venta": 916,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 2002,
   "id_venta": 917,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 2003,
   "id_venta": 917,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2004,
   "id_venta": 918,
   "id_producto": 35,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 2005,
   "id_venta": 918,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2006,
   "id_venta": 919,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2007,
   "id_venta": 920,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2008,
   "id_venta": 921,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 2009,
   "id_venta": 921,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2010,
   "id_venta": 922,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2011,
   "id_venta": 922,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 2012,
   "id_venta": 923,
   "id_producto": 24,
   "cantidad": 5,
   "precio_unitario": 109900.0,
   "subtotal": 549500.0
  },
  {
   "id_detalle": 2013,
   "id_venta": 923,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 2014,
   "id_venta": 923,
   "id_producto": 17,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2015,
   "id_venta": 923,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 2016,
   "id_venta": 923,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2017,
   "id_venta": 924,
   "id_producto": 16,
   "cantidad": 3,
   "precio_unitario": 1299900.0,
   "subtotal": 3899700.0
  },
  {
   "id_detalle": 2018,
   "id_venta": 925,
   "id_producto": 10,
   "cantidad": 3,
   "precio_unitario": 1999900.0,
   "subtotal": 5999700.0
  },
  {
   "id_detalle": 2019,
   "id_venta": 925,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 2020,
   "id_venta": 925,
   "id_producto": 9,
   "cantidad": 5,
   "precio_unitario": 2339910.0,
   "subtotal": 11699550.0
  },
  {
   "id_detalle": 2021,
   "id_venta": 926,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 2022,
   "id_venta": 926,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2023,
   "id_venta": 926,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2024,
   "id_venta": 927,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2025,
   "id_venta": 927,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 2026,
   "id_venta": 928,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2027,
   "id_venta": 928,
   "id_producto": 20,
   "cantidad": 3,
   "precio_unitario": 129900.0,
   "subtotal": 389700.0
  },
  {
   "id_detalle": 2028,
   "id_venta": 928,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2029,
   "id_venta": 929,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 440910.0,
   "subtotal": 881820.0
  },
  {
   "id_detalle": 2030,
   "id_venta": 930,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2031,
   "id_venta": 930,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 2032,
   "id_venta": 931,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 2033,
   "id_venta": 931,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2034,
   "id_venta": 931,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 2035,
   "id_venta": 932,
   "id_producto": 31,
   "cantidad": 2,
   "precio_unitario": 899900.0,
   "subtotal": 1799800.0
  },
  {
   "id_detalle": 2036,
   "id_venta": 933,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 7499900.0,
   "subtotal": 14999800.0
  },
  {
   "id_detalle": 2037,
   "id_venta": 933,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 2038,
   "id_venta": 934,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2039,
   "id_venta": 934,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2040,
   "id_venta": 934,
   "id_producto": 31,
   "cantidad": 5,
   "precio_unitario": 809910.0,
   "subtotal": 4049550.0
  },
  {
   "id_detalle": 2041,
   "id_venta": 934,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2042,
   "id_venta": 934,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2043,
   "id_venta": 935,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 2044,
   "id_venta": 936,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2045,
   "id_venta": 937,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2046,
   "id_venta": 938,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2047,
   "id_venta": 938,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2048,
   "id_venta": 939,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2049,
   "id_venta": 939,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 2050,
   "id_venta": 939,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2051,
   "id_venta": 940,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 2052,
   "id_venta": 941,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2053,
   "id_venta": 942,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 2054,
   "id_venta": 942,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 8999910.0,
   "subtotal": 8999910.0
  },
  {
   "id_detalle": 2055,
   "id_venta": 942,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 2056,
   "id_venta": 942,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2057,
   "id_venta": 942,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2058,
   "id_venta": 943,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2059,
   "id_venta": 944,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2060,
   "id_venta": 944,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 2969910.0,
   "subtotal": 2969910.0
  },
  {
   "id_detalle": 2061,
   "id_venta": 944,
   "id_producto": 19,
   "cantidad": 4,
   "precio_unitario": 159900.0,
   "subtotal": 639600.0
  },
  {
   "id_detalle": 2062,
   "id_venta": 944,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 2063,
   "id_venta": 945,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 2064,
   "id_venta": 945,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 2065,
   "id_venta": 946,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 2066,
   "id_venta": 946,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2067,
   "id_venta": 947,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2068,
   "id_venta": 947,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 2069,
   "id_venta": 948,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2070,
   "id_venta": 948,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 2071,
   "id_venta": 949,
   "id_producto": 50,
   "cantidad": 2,
   "precio_unitario": 14900.0,
   "subtotal": 29800.0
  },
  {
   "id_detalle": 2072,
   "id_venta": 950,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2073,
   "id_venta": 950,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2074,
   "id_venta": 950,
   "id_producto": 26,
   "cantidad": 4,
   "precio_unitario": 39900.0,
   "subtotal": 159600.0
  },
  {
   "id_detalle": 2075,
   "id_venta": 950,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2076,
   "id_venta": 951,
   "id_producto": 19,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 2077,
   "id_venta": 952,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2078,
   "id_venta": 953,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1709910.0,
   "subtotal": 1709910.0
  },
  {
   "id_detalle": 2079,
   "id_venta": 953,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 2080,
   "id_venta": 954,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 2081,
   "id_venta": 954,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2082,
   "id_venta": 955,
   "id_producto": 1,
   "cantidad": 4,
   "precio_unitario": 2199900.0,
   "subtotal": 8799600.0
  },
  {
   "id_detalle": 2083,
   "id_venta": 956,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 6749910.0,
   "subtotal": 6749910.0
  },
  {
   "id_detalle": 2084,
   "id_venta": 957,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2085,
   "id_venta": 957,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 2086,
   "id_venta": 958,
   "id_producto": 46,
   "cantidad": 2,
   "precio_unitario": 119900.0,
   "subtotal": 239800.0
  },
  {
   "id_detalle": 2087,
   "id_venta": 958,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2088,
   "id_venta": 958,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 2089,
   "id_venta": 959,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 2090,
   "id_venta": 960,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2091,
   "id_venta": 960,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2092,
   "id_venta": 961,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2093,
   "id_venta": 961,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 109900.0,
   "subtotal": 329700.0
  },
  {
   "id_detalle": 2094,
   "id_venta": 961,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 2095,
   "id_venta": 961,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 2096,
   "id_venta": 961,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 2097,
   "id_venta": 962,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 2098,
   "id_venta": 962,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 2099,
   "id_venta": 963,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2100,
   "id_venta": 964,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2101,
   "id_venta": 965,
   "id_producto": 15,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 2102,
   "id_venta": 965,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 2103,
   "id_venta": 966,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 2104,
   "id_venta": 966,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 2105,
   "id_venta": 966,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2106,
   "id_venta": 967,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1299900.0,
   "subtotal": 2599800.0
  },
  {
   "id_detalle": 2107,
   "id_venta": 968,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 2108,
   "id_venta": 970,
   "id_producto": 11,
   "cantidad": 4,
   "precio_unitario": 9999900.0,
   "subtotal": 39999600.0
  },
  {
   "id_detalle": 2109,
   "id_venta": 971,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2110,
   "id_venta": 972,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 2111,
   "id_venta": 972,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2112,
   "id_venta": 972,
   "id_producto": 10,
   "cantidad": 3,
   "precio_unitario": 1999900.0,
   "subtotal": 5999700.0
  },
  {
   "id_detalle": 2113,
   "id_venta": 972,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2114,
   "id_venta": 972,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2115,
   "id_venta": 973,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 2116,
   "id_venta": 974,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2117,
   "id_venta": 975,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 989910.0,
   "subtotal": 989910.0
  },
  {
   "id_detalle": 2118,
   "id_venta": 976,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 2119,
   "id_venta": 976,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2120,
   "id_venta": 976,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2121,
   "id_venta": 977,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2122,
   "id_venta": 978,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2123,
   "id_venta": 979,
   "id_producto": 16,
   "cantidad": 4,
   "precio_unitario": 1299900.0,
   "subtotal": 5199600.0
  },
  {
   "id_detalle": 2124,
   "id_venta": 979,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2125,
   "id_venta": 979,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2126,
   "id_venta": 979,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 2127,
   "id_venta": 980,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2128,
   "id_venta": 980,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2129,
   "id_venta": 980,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 143910.0,
   "subtotal": 143910.0
  },
  {
   "id_detalle": 2130,
   "id_venta": 981,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2131,
   "id_venta": 982,
   "id_producto": 15,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2132,
   "id_venta": 982,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 2133,
   "id_venta": 982,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2134,
   "id_venta": 982,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2135,
   "id_venta": 982,
   "id_producto": 36,
   "cantidad": 5,
   "precio_unitario": 79900.0,
   "subtotal": 399500.0
  },
  {
   "id_detalle": 2136,
   "id_venta": 983,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 2137,
   "id_venta": 983,
   "id_producto": 38,
   "cantidad": 5,
   "precio_unitario": 499900.0,
   "subtotal": 2499500.0
  },
  {
   "id_detalle": 2138,
   "id_venta": 984,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2139,
   "id_venta": 985,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 98910.0,
   "subtotal": 98910.0
  },
  {
   "id_detalle": 2140,
   "id_venta": 985,
   "id_producto": 5,
   "cantidad": 5,
   "precio_unitario": 7499900.0,
   "subtotal": 37499500.0
  },
  {
   "id_detalle": 2141,
   "id_venta": 985,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2142,
   "id_venta": 985,
   "id_producto": 20,
   "cantidad": 4,
   "precio_unitario": 129900.0,
   "subtotal": 519600.0
  },
  {
   "id_detalle": 2143,
   "id_venta": 985,
   "id_producto": 48,
   "cantidad": 3,
   "precio_unitario": 269900.0,
   "subtotal": 809700.0
  },
  {
   "id_detalle": 2144,
   "id_venta": 986,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2145,
   "id_venta": 987,
   "id_producto": 3,
   "cantidad": 3,
   "precio_unitario": 3099900.0,
   "subtotal": 9299700.0
  },
  {
   "id_detalle": 2146,
   "id_venta": 987,
   "id_producto": 20,
   "cantidad": 2,
   "precio_unitario": 129900.0,
   "subtotal": 259800.0
  },
  {
   "id_detalle": 2147,
   "id_venta": 988,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 2148,
   "id_venta": 989,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 2149,
   "id_venta": 989,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2150,
   "id_venta": 989,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2151,
   "id_venta": 990,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 2152,
   "id_venta": 990,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 2153,
   "id_venta": 991,
   "id_producto": 45,
   "cantidad": 1,
   "precio_unitario": 59900.0,
   "subtotal": 59900.0
  },
  {
   "id_detalle": 2154,
   "id_venta": 991,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 2155,
   "id_venta": 991,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 179910.0,
   "subtotal": 179910.0
  },
  {
   "id_detalle": 2156,
   "id_venta": 992,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2157,
   "id_venta": 992,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2158,
   "id_venta": 993,
   "id_producto": 44,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 2159,
   "id_venta": 993,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2160,
   "id_venta": 993,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2161,
   "id_venta": 994,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 2162,
   "id_venta": 995,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2163,
   "id_venta": 995,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 2164,
   "id_venta": 996,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2165,
   "id_venta": 997,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2166,
   "id_venta": 998,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 2167,
   "id_venta": 998,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2168,
   "id_venta": 998,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 2169,
   "id_venta": 998,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2170,
   "id_venta": 999,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 2171,
   "id_venta": 1000,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2172,
   "id_venta": 1001,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 2173,
   "id_venta": 1002,
   "id_producto": 1,
   "cantidad": 3,
   "precio_unitario": 2199900.0,
   "subtotal": 6599700.0
  },
  {
   "id_detalle": 2174,
   "id_venta": 1003,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2175,
   "id_venta": 1004,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2176,
   "id_venta": 1005,
   "id_producto": 23,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 2177,
   "id_venta": 1006,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 2178,
   "id_venta": 1007,
   "id_producto": 47,
   "cantidad": 1,
   "precio_unitario": 159900.0,
   "subtotal": 159900.0
  },
  {
   "id_detalle": 2179,
   "id_venta": 1008,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2180,
   "id_venta": 1008,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 2181,
   "id_venta": 1009,
   "id_producto": 37,
   "cantidad": 4,
   "precio_unitario": 199900.0,
   "subtotal": 799600.0
  },
  {
   "id_detalle": 2182,
   "id_venta": 1009,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 2183,
   "id_venta": 1010,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 2184,
   "id_venta": 1010,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 2185,
   "id_venta": 1011,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 2186,
   "id_venta": 1011,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 2187,
   "id_venta": 1011,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2188,
   "id_venta": 1012,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2189,
   "id_venta": 1012,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 2190,
   "id_venta": 1013,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2191,
   "id_venta": 1013,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2192,
   "id_venta": 1014,
   "id_producto": 6,
   "cantidad": 2,
   "precio_unitario": 2499900.0,
   "subtotal": 4999800.0
  },
  {
   "id_detalle": 2193,
   "id_venta": 1014,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 377910.0,
   "subtotal": 377910.0
  },
  {
   "id_detalle": 2194,
   "id_venta": 1014,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 2195,
   "id_venta": 1015,
   "id_producto": 10,
   "cantidad": 5,
   "precio_unitario": 1999900.0,
   "subtotal": 9999500.0
  },
  {
   "id_detalle": 2196,
   "id_venta": 1016,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2197,
   "id_venta": 1016,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2198,
   "id_venta": 1016,
   "id_producto": 37,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2199,
   "id_venta": 1017,
   "id_producto": 39,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2200,
   "id_venta": 1018,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 2201,
   "id_venta": 1019,
   "id_producto": 27,
   "cantidad": 1,
   "precio_unitario": 89900.0,
   "subtotal": 89900.0
  },
  {
   "id_detalle": 2202,
   "id_venta": 1019,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 2203,
   "id_venta": 1020,
   "id_producto": 26,
   "cantidad": 3,
   "precio_unitario": 39900.0,
   "subtotal": 119700.0
  },
  {
   "id_detalle": 2204,
   "id_venta": 1020,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2205,
   "id_venta": 1020,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 2206,
   "id_venta": 1020,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 2207,
   "id_venta": 1021,
   "id_producto": 18,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2208,
   "id_venta": 1022,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 2209,
   "id_venta": 1022,
   "id_producto": 27,
   "cantidad": 2,
   "precio_unitario": 89900.0,
   "subtotal": 179800.0
  },
  {
   "id_detalle": 2210,
   "id_venta": 1022,
   "id_producto": 11,
   "cantidad": 2,
   "precio_unitario": 9999900.0,
   "subtotal": 19999800.0
  },
  {
   "id_detalle": 2211,
   "id_venta": 1023,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2212,
   "id_venta": 1023,
   "id_producto": 11,
   "cantidad": 1,
   "precio_unitario": 9999900.0,
   "subtotal": 9999900.0
  },
  {
   "id_detalle": 2213,
   "id_venta": 1023,
   "id_producto": 23,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2214,
   "id_venta": 1023,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2215,
   "id_venta": 1023,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 2216,
   "id_venta": 1024,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 2217,
   "id_venta": 1024,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2218,
   "id_venta": 1025,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 143910.0,
   "subtotal": 287820.0
  },
  {
   "id_detalle": 2219,
   "id_venta": 1026,
   "id_producto": 38,
   "cantidad": 3,
   "precio_unitario": 499900.0,
   "subtotal": 1499700.0
  },
  {
   "id_detalle": 2220,
   "id_venta": 1026,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2221,
   "id_venta": 1027,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 2222,
   "id_venta": 1027,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 2223,
   "id_venta": 1029,
   "id_producto": 50,
   "cantidad": 3,
   "precio_unitario": 13410.0,
   "subtotal": 40230.0
  },
  {
   "id_detalle": 2224,
   "id_venta": 1029,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 2225,
   "id_venta": 1029,
   "id_producto": 47,
   "cantidad": 5,
   "precio_unitario": 143910.0,
   "subtotal": 719550.0
  },
  {
   "id_detalle": 2226,
   "id_venta": 1029,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 2227,
   "id_venta": 1030,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2228,
   "id_venta": 1030,
   "id_producto": 47,
   "cantidad": 4,
   "precio_unitario": 159900.0,
   "subtotal": 639600.0
  },
  {
   "id_detalle": 2229,
   "id_venta": 1030,
   "id_producto": 19,
   "cantidad": 3,
   "precio_unitario": 159900.0,
   "subtotal": 479700.0
  },
  {
   "id_detalle": 2230,
   "id_venta": 1031,
   "id_producto": 34,
   "cantidad": 1,
   "precio_unitario": 489900.0,
   "subtotal": 489900.0
  },
  {
   "id_detalle": 2231,
   "id_venta": 1031,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2232,
   "id_venta": 1031,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2233,
   "id_venta": 1032,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2234,
   "id_venta": 1033,
   "id_producto": 24,
   "cantidad": 2,
   "precio_unitario": 109900.0,
   "subtotal": 219800.0
  },
  {
   "id_detalle": 2235,
   "id_venta": 1034,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 2236,
   "id_venta": 1034,
   "id_producto": 48,
   "cantidad": 4,
   "precio_unitario": 269900.0,
   "subtotal": 1079600.0
  },
  {
   "id_detalle": 2237,
   "id_venta": 1034,
   "id_producto": 9,
   "cantidad": 3,
   "precio_unitario": 2339910.0,
   "subtotal": 7019730.0
  },
  {
   "id_detalle": 2238,
   "id_venta": 1035,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2239,
   "id_venta": 1035,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2240,
   "id_venta": 1035,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 242910.0,
   "subtotal": 242910.0
  },
  {
   "id_detalle": 2241,
   "id_venta": 1036,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 2242,
   "id_venta": 1036,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 2243,
   "id_venta": 1037,
   "id_producto": 16,
   "cantidad": 1,
   "precio_unitario": 1299900.0,
   "subtotal": 1299900.0
  },
  {
   "id_detalle": 2244,
   "id_venta": 1038,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 2245,
   "id_venta": 1038,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2246,
   "id_venta": 1038,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2247,
   "id_venta": 1039,
   "id_producto": 17,
   "cantidad": 2,
   "precio_unitario": 1099900.0,
   "subtotal": 2199800.0
  },
  {
   "id_detalle": 2248,
   "id_venta": 1039,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2249,
   "id_venta": 1040,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2250,
   "id_venta": 1040,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2251,
   "id_venta": 1040,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2252,
   "id_venta": 1041,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 2253,
   "id_venta": 1041,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 2254,
   "id_venta": 1041,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2255,
   "id_venta": 1042,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2256,
   "id_venta": 1043,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2257,
   "id_venta": 1043,
   "id_producto": 43,
   "cantidad": 2,
   "precio_unitario": 329900.0,
   "subtotal": 659800.0
  },
  {
   "id_detalle": 2258,
   "id_venta": 1044,
   "id_producto": 27,
   "cantidad": 3,
   "precio_unitario": 89900.0,
   "subtotal": 269700.0
  },
  {
   "id_detalle": 2259,
   "id_venta": 1044,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 296910.0,
   "subtotal": 296910.0
  },
  {
   "id_detalle": 2260,
   "id_venta": 1044,
   "id_producto": 8,
   "cantidad": 2,
   "precio_unitario": 4799900.0,
   "subtotal": 9599800.0
  },
  {
   "id_detalle": 2261,
   "id_venta": 1044,
   "id_producto": 10,
   "cantidad": 1,
   "precio_unitario": 1999900.0,
   "subtotal": 1999900.0
  },
  {
   "id_detalle": 2262,
   "id_venta": 1045,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 674910.0,
   "subtotal": 1349820.0
  },
  {
   "id_detalle": 2263,
   "id_venta": 1045,
   "id_producto": 1,
   "cantidad": 2,
   "precio_unitario": 2199900.0,
   "subtotal": 4399800.0
  },
  {
   "id_detalle": 2264,
   "id_venta": 1045,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 2265,
   "id_venta": 1045,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 2266,
   "id_venta": 1046,
   "id_producto": 33,
   "cantidad": 3,
   "precio_unitario": 169900.0,
   "subtotal": 509700.0
  },
  {
   "id_detalle": 2267,
   "id_venta": 1046,
   "id_producto": 18,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2268,
   "id_venta": 1046,
   "id_producto": 41,
   "cantidad": 2,
   "precio_unitario": 179910.0,
   "subtotal": 359820.0
  },
  {
   "id_detalle": 2269,
   "id_venta": 1047,
   "id_producto": 33,
   "cantidad": 1,
   "precio_unitario": 169900.0,
   "subtotal": 169900.0
  },
  {
   "id_detalle": 2270,
   "id_venta": 1047,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 2271,
   "id_venta": 1047,
   "id_producto": 5,
   "cantidad": 2,
   "precio_unitario": 6749910.0,
   "subtotal": 13499820.0
  },
  {
   "id_detalle": 2272,
   "id_venta": 1048,
   "id_producto": 4,
   "cantidad": 2,
   "precio_unitario": 3499900.0,
   "subtotal": 6999800.0
  },
  {
   "id_detalle": 2273,
   "id_venta": 1048,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2274,
   "id_venta": 1048,
   "id_producto": 27,
   "cantidad": 4,
   "precio_unitario": 89900.0,
   "subtotal": 359600.0
  },
  {
   "id_detalle": 2275,
   "id_venta": 1049,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2276,
   "id_venta": 1049,
   "id_producto": 11,
   "cantidad": 3,
   "precio_unitario": 9999900.0,
   "subtotal": 29999700.0
  },
  {
   "id_detalle": 2277,
   "id_venta": 1050,
   "id_producto": 41,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 2278,
   "id_venta": 1050,
   "id_producto": 31,
   "cantidad": 5,
   "precio_unitario": 899900.0,
   "subtotal": 4499500.0
  },
  {
   "id_detalle": 2279,
   "id_venta": 1051,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 2280,
   "id_venta": 1052,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 2281,
   "id_venta": 1052,
   "id_producto": 30,
   "cantidad": 3,
   "precio_unitario": 1199900.0,
   "subtotal": 3599700.0
  },
  {
   "id_detalle": 2282,
   "id_venta": 1053,
   "id_producto": 9,
   "cantidad": 1,
   "precio_unitario": 2599900.0,
   "subtotal": 2599900.0
  },
  {
   "id_detalle": 2283,
   "id_venta": 1053,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2284,
   "id_venta": 1053,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2285,
   "id_venta": 1054,
   "id_producto": 33,
   "cantidad": 5,
   "precio_unitario": 152910.0,
   "subtotal": 764550.0
  },
  {
   "id_detalle": 2286,
   "id_venta": 1054,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 2287,
   "id_venta": 1055,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2288,
   "id_venta": 1055,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2289,
   "id_venta": 1055,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2290,
   "id_venta": 1055,
   "id_producto": 33,
   "cantidad": 2,
   "precio_unitario": 169900.0,
   "subtotal": 339800.0
  },
  {
   "id_detalle": 2291,
   "id_venta": 1056,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2292,
   "id_venta": 1056,
   "id_producto": 44,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2293,
   "id_venta": 1057,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2294,
   "id_venta": 1057,
   "id_producto": 2,
   "cantidad": 1,
   "precio_unitario": 2799900.0,
   "subtotal": 2799900.0
  },
  {
   "id_detalle": 2295,
   "id_venta": 1058,
   "id_producto": 50,
   "cantidad": 3,
   "precio_unitario": 13410.0,
   "subtotal": 40230.0
  },
  {
   "id_detalle": 2296,
   "id_venta": 1058,
   "id_producto": 10,
   "cantidad": 2,
   "precio_unitario": 1999900.0,
   "subtotal": 3999800.0
  },
  {
   "id_detalle": 2297,
   "id_venta": 1059,
   "id_producto": 26,
   "cantidad": 2,
   "precio_unitario": 39900.0,
   "subtotal": 79800.0
  },
  {
   "id_detalle": 2298,
   "id_venta": 1060,
   "id_producto": 42,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2299,
   "id_venta": 1061,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 2300,
   "id_venta": 1063,
   "id_producto": 22,
   "cantidad": 1,
   "precio_unitario": 449910.0,
   "subtotal": 449910.0
  },
  {
   "id_detalle": 2301,
   "id_venta": 1063,
   "id_producto": 48,
   "cantidad": 1,
   "precio_unitario": 269900.0,
   "subtotal": 269900.0
  },
  {
   "id_detalle": 2302,
   "id_venta": 1063,
   "id_producto": 40,
   "cantidad": 2,
   "precio_unitario": 1899900.0,
   "subtotal": 3799800.0
  },
  {
   "id_detalle": 2303,
   "id_venta": 1063,
   "id_producto": 33,
   "cantidad": 4,
   "precio_unitario": 169900.0,
   "subtotal": 679600.0
  },
  {
   "id_detalle": 2304,
   "id_venta": 1064,
   "id_producto": 31,
   "cantidad": 1,
   "precio_unitario": 899900.0,
   "subtotal": 899900.0
  },
  {
   "id_detalle": 2305,
   "id_venta": 1064,
   "id_producto": 13,
   "cantidad": 1,
   "precio_unitario": 549900.0,
   "subtotal": 549900.0
  },
  {
   "id_detalle": 2306,
   "id_venta": 1065,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 189900.0,
   "subtotal": 189900.0
  },
  {
   "id_detalle": 2307,
   "id_venta": 1065,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2308,
   "id_venta": 1066,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2309,
   "id_venta": 1067,
   "id_producto": 24,
   "cantidad": 1,
   "precio_unitario": 109900.0,
   "subtotal": 109900.0
  },
  {
   "id_detalle": 2310,
   "id_venta": 1067,
   "id_producto": 49,
   "cantidad": 2,
   "precio_unitario": 49900.0,
   "subtotal": 99800.0
  },
  {
   "id_detalle": 2311,
   "id_venta": 1067,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2312,
   "id_venta": 1068,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2313,
   "id_venta": 1068,
   "id_producto": 38,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2314,
   "id_venta": 1069,
   "id_producto": 35,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2315,
   "id_venta": 1069,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 2316,
   "id_venta": 1069,
   "id_producto": 7,
   "cantidad": 1,
   "precio_unitario": 3999900.0,
   "subtotal": 3999900.0
  },
  {
   "id_detalle": 2317,
   "id_venta": 1069,
   "id_producto": 22,
   "cantidad": 2,
   "precio_unitario": 499900.0,
   "subtotal": 999800.0
  },
  {
   "id_detalle": 2318,
   "id_venta": 1070,
   "id_producto": 34,
   "cantidad": 2,
   "precio_unitario": 489900.0,
   "subtotal": 979800.0
  },
  {
   "id_detalle": 2319,
   "id_venta": 1071,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2320,
   "id_venta": 1071,
   "id_producto": 36,
   "cantidad": 2,
   "precio_unitario": 79900.0,
   "subtotal": 159800.0
  },
  {
   "id_detalle": 2321,
   "id_venta": 1072,
   "id_producto": 37,
   "cantidad": 3,
   "precio_unitario": 199900.0,
   "subtotal": 599700.0
  },
  {
   "id_detalle": 2322,
   "id_venta": 1072,
   "id_producto": 5,
   "cantidad": 1,
   "precio_unitario": 7499900.0,
   "subtotal": 7499900.0
  },
  {
   "id_detalle": 2323,
   "id_venta": 1073,
   "id_producto": 6,
   "cantidad": 1,
   "precio_unitario": 2499900.0,
   "subtotal": 2499900.0
  },
  {
   "id_detalle": 2324,
   "id_venta": 1073,
   "id_producto": 21,
   "cantidad": 2,
   "precio_unitario": 419900.0,
   "subtotal": 839800.0
  },
  {
   "id_detalle": 2325,
   "id_venta": 1074,
   "id_producto": 28,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2326,
   "id_venta": 1075,
   "id_producto": 12,
   "cantidad": 2,
   "precio_unitario": 3299900.0,
   "subtotal": 6599800.0
  },
  {
   "id_detalle": 2327,
   "id_venta": 1075,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2328,
   "id_venta": 1075,
   "id_producto": 25,
   "cantidad": 1,
   "precio_unitario": 197910.0,
   "subtotal": 197910.0
  },
  {
   "id_detalle": 2329,
   "id_venta": 1076,
   "id_producto": 11,
   "cantidad": 3,
   "precio_unitario": 9999900.0,
   "subtotal": 29999700.0
  },
  {
   "id_detalle": 2330,
   "id_venta": 1078,
   "id_producto": 46,
   "cantidad": 1,
   "precio_unitario": 119900.0,
   "subtotal": 119900.0
  },
  {
   "id_detalle": 2331,
   "id_venta": 1079,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 2332,
   "id_venta": 1079,
   "id_producto": 19,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2333,
   "id_venta": 1079,
   "id_producto": 12,
   "cantidad": 1,
   "precio_unitario": 3299900.0,
   "subtotal": 3299900.0
  },
  {
   "id_detalle": 2334,
   "id_venta": 1080,
   "id_producto": 42,
   "cantidad": 3,
   "precio_unitario": 197910.0,
   "subtotal": 593730.0
  },
  {
   "id_detalle": 2335,
   "id_venta": 1081,
   "id_producto": 3,
   "cantidad": 1,
   "precio_unitario": 3099900.0,
   "subtotal": 3099900.0
  },
  {
   "id_detalle": 2336,
   "id_venta": 1082,
   "id_producto": 25,
   "cantidad": 2,
   "precio_unitario": 219900.0,
   "subtotal": 439800.0
  },
  {
   "id_detalle": 2337,
   "id_venta": 1082,
   "id_producto": 38,
   "cantidad": 1,
   "precio_unitario": 499900.0,
   "subtotal": 499900.0
  },
  {
   "id_detalle": 2338,
   "id_venta": 1083,
   "id_producto": 9,
   "cantidad": 5,
   "precio_unitario": 2599900.0,
   "subtotal": 12999500.0
  },
  {
   "id_detalle": 2339,
   "id_venta": 1083,
   "id_producto": 24,
   "cantidad": 3,
   "precio_unitario": 109900.0,
   "subtotal": 329700.0
  },
  {
   "id_detalle": 2340,
   "id_venta": 1083,
   "id_producto": 33,
   "cantidad": 4,
   "precio_unitario": 152910.0,
   "subtotal": 611640.0
  },
  {
   "id_detalle": 2341,
   "id_venta": 1084,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2342,
   "id_venta": 1085,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 71910.0,
   "subtotal": 71910.0
  },
  {
   "id_detalle": 2343,
   "id_venta": 1086,
   "id_producto": 30,
   "cantidad": 1,
   "precio_unitario": 1199900.0,
   "subtotal": 1199900.0
  },
  {
   "id_detalle": 2344,
   "id_venta": 1086,
   "id_producto": 21,
   "cantidad": 1,
   "precio_unitario": 419900.0,
   "subtotal": 419900.0
  },
  {
   "id_detalle": 2345,
   "id_venta": 1087,
   "id_producto": 43,
   "cantidad": 1,
   "precio_unitario": 329900.0,
   "subtotal": 329900.0
  },
  {
   "id_detalle": 2346,
   "id_venta": 1087,
   "id_producto": 36,
   "cantidad": 1,
   "precio_unitario": 79900.0,
   "subtotal": 79900.0
  },
  {
   "id_detalle": 2347,
   "id_venta": 1088,
   "id_producto": 14,
   "cantidad": 1,
   "precio_unitario": 749900.0,
   "subtotal": 749900.0
  },
  {
   "id_detalle": 2348,
   "id_venta": 1088,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 179910.0,
   "subtotal": 359820.0
  },
  {
   "id_detalle": 2349,
   "id_venta": 1088,
   "id_producto": 42,
   "cantidad": 1,
   "precio_unitario": 219900.0,
   "subtotal": 219900.0
  },
  {
   "id_detalle": 2350,
   "id_venta": 1089,
   "id_producto": 41,
   "cantidad": 1,
   "precio_unitario": 199900.0,
   "subtotal": 199900.0
  },
  {
   "id_detalle": 2351,
   "id_venta": 1089,
   "id_producto": 20,
   "cantidad": 1,
   "precio_unitario": 129900.0,
   "subtotal": 129900.0
  },
  {
   "id_detalle": 2352,
   "id_venta": 1090,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2353,
   "id_venta": 1091,
   "id_producto": 37,
   "cantidad": 2,
   "precio_unitario": 199900.0,
   "subtotal": 399800.0
  },
  {
   "id_detalle": 2354,
   "id_venta": 1091,
   "id_producto": 50,
   "cantidad": 3,
   "precio_unitario": 14900.0,
   "subtotal": 44700.0
  },
  {
   "id_detalle": 2355,
   "id_venta": 1091,
   "id_producto": 32,
   "cantidad": 2,
   "precio_unitario": 189900.0,
   "subtotal": 379800.0
  },
  {
   "id_detalle": 2356,
   "id_venta": 1091,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 2357,
   "id_venta": 1092,
   "id_producto": 47,
   "cantidad": 2,
   "precio_unitario": 159900.0,
   "subtotal": 319800.0
  },
  {
   "id_detalle": 2358,
   "id_venta": 1092,
   "id_producto": 8,
   "cantidad": 1,
   "precio_unitario": 4799900.0,
   "subtotal": 4799900.0
  },
  {
   "id_detalle": 2359,
   "id_venta": 1092,
   "id_producto": 14,
   "cantidad": 4,
   "precio_unitario": 749900.0,
   "subtotal": 2999600.0
  },
  {
   "id_detalle": 2360,
   "id_venta": 1092,
   "id_producto": 32,
   "cantidad": 1,
   "precio_unitario": 170910.0,
   "subtotal": 170910.0
  },
  {
   "id_detalle": 2361,
   "id_venta": 1093,
   "id_producto": 3,
   "cantidad": 3,
   "precio_unitario": 3099900.0,
   "subtotal": 9299700.0
  },
  {
   "id_detalle": 2362,
   "id_venta": 1094,
   "id_producto": 14,
   "cantidad": 2,
   "precio_unitario": 749900.0,
   "subtotal": 1499800.0
  },
  {
   "id_detalle": 2363,
   "id_venta": 1095,
   "id_producto": 49,
   "cantidad": 1,
   "precio_unitario": 49900.0,
   "subtotal": 49900.0
  },
  {
   "id_detalle": 2364,
   "id_venta": 1095,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2365,
   "id_venta": 1095,
   "id_producto": 3,
   "cantidad": 2,
   "precio_unitario": 3099900.0,
   "subtotal": 6199800.0
  },
  {
   "id_detalle": 2366,
   "id_venta": 1096,
   "id_producto": 50,
   "cantidad": 1,
   "precio_unitario": 14900.0,
   "subtotal": 14900.0
  },
  {
   "id_detalle": 2367,
   "id_venta": 1097,
   "id_producto": 13,
   "cantidad": 2,
   "precio_unitario": 549900.0,
   "subtotal": 1099800.0
  },
  {
   "id_detalle": 2368,
   "id_venta": 1097,
   "id_producto": 4,
   "cantidad": 1,
   "precio_unitario": 3499900.0,
   "subtotal": 3499900.0
  },
  {
   "id_detalle": 2369,
   "id_venta": 1097,
   "id_producto": 40,
   "cantidad": 1,
   "precio_unitario": 1899900.0,
   "subtotal": 1899900.0
  },
  {
   "id_detalle": 2370,
   "id_venta": 1098,
   "id_producto": 8,
   "cantidad": 3,
   "precio_unitario": 4799900.0,
   "subtotal": 14399700.0
  },
  {
   "id_detalle": 2371,
   "id_venta": 1099,
   "id_producto": 26,
   "cantidad": 1,
   "precio_unitario": 39900.0,
   "subtotal": 39900.0
  },
  {
   "id_detalle": 2372,
   "id_venta": 1100,
   "id_producto": 29,
   "cantidad": 1,
   "precio_unitario": 1099900.0,
   "subtotal": 1099900.0
  },
  {
   "id_detalle": 2373,
   "id_venta": 1100,
   "id_producto": 16,
   "cantidad": 2,
   "precio_unitario": 1169910.0,
   "subtotal": 2339820.0
  }
 ]
};
