-- Habilitar extensión para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================================================
-- 1. LIMPIEZA PREVIA (Borramos todo el historial de la BD)
-- =====================================================================================
DROP TABLE IF EXISTS public.booking_items_rutae CASCADE;
DROP TABLE IF EXISTS public.cart_items_rutae CASCADE;
DROP TABLE IF EXISTS public.bookings_rutae CASCADE;
DROP TABLE IF EXISTS public.activity_packages_rutae CASCADE;
DROP TABLE IF EXISTS public.activities_rutae CASCADE;
DROP TABLE IF EXISTS public.categories_rutae CASCADE;
DROP TABLE IF EXISTS public.customers_rutae CASCADE;
DROP TABLE IF EXISTS public.contact_messages_rutae CASCADE;
DROP TABLE IF EXISTS public.custom_quotes_rutae CASCADE;
DROP TABLE IF EXISTS public.fifa_experiences_rutae CASCADE;

-- =====================================================================================
-- 2. CREACIÓN DE TABLAS
-- =====================================================================================
CREATE TABLE public.categories_rutae (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  slug VARCHAR NOT NULL UNIQUE
);

CREATE TABLE public.activities_rutae (
  id SERIAL PRIMARY KEY,
  slug VARCHAR NOT NULL UNIQUE, 
  title VARCHAR NOT NULL,
  plan_type VARCHAR NOT NULL, 
  destination VARCHAR NOT NULL,
  price NUMERIC NOT NULL,
  currency VARCHAR DEFAULT 'MXN',
  tax_included BOOLEAN DEFAULT true,
  description TEXT,
  suggested_route JSONB DEFAULT '[]'::jsonb, 
  included JSONB DEFAULT '[]'::jsonb, 
  logistics JSONB DEFAULT '{}'::jsonb, 
  category_id INTEGER REFERENCES public.categories_rutae(id),
  images JSONB DEFAULT '[]'::jsonb, 
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.customers_rutae (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name VARCHAR NOT NULL,
  last_name VARCHAR NOT NULL,
  email VARCHAR NOT NULL UNIQUE,
  phone VARCHAR,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.custom_quotes_rutae (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR NOT NULL,
  customer_email VARCHAR NOT NULL,
  phone VARCHAR,
  destination VARCHAR,
  pax_qty INTEGER,
  budget VARCHAR,
  special_requests TEXT,
  start_date DATE,
  status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.contact_messages_rutae (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR,
  phone VARCHAR,
  email VARCHAR,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.cart_items_rutae (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR NOT NULL,
  activity_id INTEGER REFERENCES public.activities_rutae(id),
  scheduled_date DATE NOT NULL,
  scheduled_time TIME,
  pax_qty INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.bookings_rutae (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES public.customers_rutae(id),
  session_id VARCHAR, 
  total_amount NUMERIC NOT NULL,
  payment_status VARCHAR DEFAULT 'pending',
  transaction_id VARCHAR,
  payment_provider VARCHAR,
  payment_date TIMESTAMPTZ,
  pais VARCHAR,
  direccion TEXT,
  localidad VARCHAR,
  estado VARCHAR,
  codigo_postal VARCHAR,
  order_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.booking_items_rutae (
  id SERIAL PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings_rutae(id),
  activity_id INTEGER REFERENCES public.activities_rutae(id),
  scheduled_date DATE NOT NULL,
  scheduled_time TIME,
  pax_qty INTEGER DEFAULT 1,
  unit_price NUMERIC NOT NULL,
  custom_destination VARCHAR
);

CREATE TABLE public.fifa_experiences_rutae (
  id SERIAL PRIMARY KEY,
  title VARCHAR NOT NULL,
  subtitle VARCHAR,
  description TEXT,
  items JSONB DEFAULT '[]'::jsonb,
  image_url TEXT,
  order_index INTEGER DEFAULT 0
);

-- =====================================================================================
-- 3. POLÍTICAS DE SEGURIDAD RLS
-- =====================================================================================
ALTER TABLE public.categories_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fifa_experiences_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_items_rutae ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_quotes_rutae ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura pública catálogos" ON public.categories_rutae FOR SELECT USING (true);
CREATE POLICY "Lectura pública actividades" ON public.activities_rutae FOR SELECT USING (true);
CREATE POLICY "Lectura pública fifa" ON public.fifa_experiences_rutae FOR SELECT USING (true);
CREATE POLICY "Acceso total a clientes en checkout" ON public.customers_rutae FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso total a reservas en checkout" ON public.bookings_rutae FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso total a items de reserva" ON public.booking_items_rutae FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir inserción anónima cotizaciones" ON public.custom_quotes_rutae FOR INSERT WITH CHECK (true);

-- =====================================================================================
-- 4. INSERTAR CATEGORÍAS
-- =====================================================================================
INSERT INTO public.categories_rutae (name, slug) VALUES 
('Experiencias de Cocina', 'experiencias-cocina'),
('Rutas Gastronómicas Regionales', 'rutas-regionales'),
('Rutas de Café', 'rutas-cafe'),
('Rutas de Vino y Queso', 'rutas-vino-queso');

-- =====================================================================================
-- 5. MIGRACIÓN CON IMÁGENES ACTUALIZADAS
-- =====================================================================================
INSERT INTO public.activities_rutae (slug, title, plan_type, destination, price, currency, tax_included, description, included, logistics, category_id, images) VALUES

-- CATEGORÍA 1: EXPERIENCIAS DE COCINA (ID 1)
('cocina-tradicional-cuetzalan', 'Cocina tradicional en Cuetzalan', 'Experiencias de cocina', 'Puebla', 2800.00, 'MXN', true, 
'Cuetzalan, ubicado en la Sierra Norte de Puebla, conserva una de las tradiciones gastronómicas más auténticas de la región.', 
'["Recorrido guiado por mercado tradicional", "Taller de cocina tradicional nahua", "Preparación de platillos regionales", "Comida tradicional", "Café tostado y molido (250 g)"]'::jsonb, 
'{"no_incluye": ["Hospedaje en Cuetzalan", "Compras personales", "Propinas", "Servicios no especificados"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1564987258385-d6023d8c1c43?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('cocinar-teotitlan-valle', 'Cocinar en Teotitlán del Valle', 'Experiencias de cocina', 'Oaxaca', 3400.00, 'MXN', true, 
'La cocina tradicional zapoteca conserva técnicas que han pasado de generación en generación durante siglos.', 
'["Recorrido guiado por mercado tradicional", "Taller de cocina tradicional zapoteca", "Preparación de platillos regionales", "Recetario impreso"]'::jsonb, 
'{"no_incluye": ["Compras personales", "Cena", "Propinas", "Servicios no especificados"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1582281240161-0738e4a9057b?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('mercado-patzcuaro-sopa-tarasca', 'Mercado de Pátzcuaro + sopa tarasca con cocinera purépecha', 'Experiencias de cocina', 'Michoacán', 3610.00, 'MXN', true, 
'La cocina purépecha conserva técnicas, ingredientes y recetas que han pasado de generación en generación en las comunidades de la meseta michoacana.', 
'["Recorrido guiado por el mercado", "Experiencia culinaria tradicional purépecha", "Preparación de platillos regionales", "Comida tradicional en comunidad", "Recetario impreso"]'::jsonb, 
'{"no_incluye": ["Hospedaje", "Compras personales"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('mercado-san-cristobal-tamales', 'Mercado de San Cristóbal + tamales tzeltales', 'Experiencias de cocina', 'Chiapas', 3700.00, 'MXN', true, 
'Los tamales en Chiapas tienen más de 20 variantes distintas según la comunidad. En las comunidades tzeltales se utiliza hoja de mashan.', 
'["Recorrido por el mercado", "Experiencia culinaria con familia local tzeltal", "Preparación tradicional de tamales", "4 tamales para llevar"]'::jsonb, 
'{"no_incluye": ["Hospedaje", "Compras personales"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('mercado-tradicional-merida-2100', 'Mercado tradicional de Mérida', 'Experiencias de cocina', 'Yucatán', 2100.00, 'MXN', true, 
'La cocina yucateca posee una identidad única dentro de México gracias al uso de ingredientes emblemáticos como achiote, chile habanero, naranja agria y recados tradicionales.', 
'["Recorrido guiado por el mercado Lucas de Gálvez", "Degustaciones tradicionales durante el recorrido", "Introducción a ingredientes y cocina yucateca", "Comida tradicional yucateca", "Experiencia gastronómica guiada"]'::jsonb, 
'{"no_incluye": ["Hospedaje", "Compras personales", "Propinas", "Servicios no especificados"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('mercado-tradicional-merida-3140', 'Mercado tradicional de Mérida', 'Experiencias de cocina', 'Yucatán', 3140.00, 'MXN', true, 
'La cocina yucateca posee una identidad única dentro de México gracias al uso de ingredientes emblemáticos como achiote, chile habanero, naranja agria y recados tradicionales.', 
'["Recorrido guiado por el mercado Lucas de Gálvez", "Introducción a ingredientes y cocina tradicional yucateca", "Degustaciones tradicionales durante el recorrido", "Comida tradicional yucateca"]'::jsonb, 
'{"no_incluye": ["Hospedaje", "Compras personales", "Propinas", "Servicios no especificados"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('tianguis-tradicional-horno-lena', 'Tianguis tradicional y cocina en horno de leña', 'Experiencias de cocina', 'Jalisco', 2860.00, 'MXN', true, 
'Tonalá conserva una de las tradiciones artesanales y gastronómicas más representativas de Jalisco.', 
'["Recorrido por el tianguis tradicional de Tonalá", "Comida preparada en horno de leña", "Visita a taller artesanal de alfarería", "Pieza de barro burnido de regalo"]'::jsonb, 
'{"no_incluye": ["Hospedaje", "Compras adicionales", "Propinas", "Servicios no especificados"]}'::jsonb, 1,
'["https://images.unsplash.com/photo-1581349485608-9469926a8e5e?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

-- CATEGORÍA 2: RUTAS GASTRONÓMICAS REGIONALES (ID 2)
('cocina-tradicional-mixteca-huajuapan', 'Cocina tradicional mixteca en Huajuapan', 'Rutas gastronómicas', 'Oaxaca', 8690.00, 'MXN', true, 
'La cocina mixteca es una de las tradiciones gastronómicas más antiguas y menos exploradas de México.', 
'["Hotel boutique", "Desayuno", "Taller de cocina tradicional mixteca", "Comidas tradicionales", "Visita a productores locales", "Bolsa con productos regionales para llevar"]'::jsonb, 
'{"no_incluye": ["Compras personales", "Propinas", "Servicios no especificados"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-cochinita-sabores-mayab', 'Ruta de la Cochinita y los Sabores del Mayab', 'Rutas gastronómicas', 'Yucatán', 18590.00, 'MXN', true, 
'La cocina yucateca es una de las más distintivas de México gracias a ingredientes únicos como el achiote, el chile habanero y la naranja agria.', 
'["1 Noche en Hotel Boutique en Mérida + 1 Noche en Hacienda Restaurada", "Desayuno", "Comida", "Mercados + Cocinera Maya + Horno Pib + Apiario", "Transporte desde Mérida"]'::jsonb, 
'{"no_incluye": ["Vuelo a Mérida", "Compras Personales"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1562252185-16feebe22b25?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-siete-moles-oaxaca', 'Ruta de los Siete Moles de Oaxaca', 'Rutas gastronómicas', 'Oaxaca', 21440.00, 'MXN', true, 
'El mole oaxaqueño no es uno solo: son siete variedades tradicionales, cada una ligada a una región, celebración y forma distinta de cocinar.', 
'["Hotel Boutique", "Desayuno", "Comida", "3 Cocineras + 4 Clases", "Mercados", "Transporte Interno"]'::jsonb, 
'{"no_incluye": ["Vuelo a Oaxaca", "Compras Personales"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-mariscos-costa-sinaloa', 'Ruta de Mariscos en la Costa de Sinaloa', 'Rutas gastronómicas', 'Sinaloa', 16760.00, 'MXN', true, 
'Sinaloa es una de las despensas marinas más importantes del país: camarón azul del Pacífico, callo de hacha, almejas blancas, huachinango, pargo y róbalo.', 
'["Hotel Boutique en Mazatlán", "Desayuno", "Comida", "Mercado + Panga + Cosalá", "Transporte desde Aeropuerto Mazatlán"]'::jsonb, 
'{"no_incluye": ["Vuelo", "Compras Personales"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-cacao-chocolate-tabasco', 'Ruta del Cacao y Chocolate en Tabasco', 'Rutas gastronómicas', 'Tabasco', 11820.00, 'MXN', true, 
'Tabasco es una de las regiones de origen del cacao en Mesoamérica. Desde tiempos olmecas y mayas, el cacao ha formado parte de la alimentación.', 
'["Hacienda boutique", "Desayuno", "2 Comidas", "Visita a 2 haciendas cacaoteras", "Taller de chocolate desde el grano", "Transporte desde Villahermosa", "250 g de chocolate de propia hechura"]'::jsonb, 
'{"no_incluye": ["Vuelo", "Compras personales"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-maiz-criollo-mixteca', 'Ruta del Maíz Criollo en la Mixteca', 'Rutas gastronómicas', 'Oaxaca', 16630.00, 'MXN', true, 
'México cuenta con 64 razas de maíz criollo documentadas y la Mixteca alta de Oaxaca conserva una de las mayores diversidades del país.', 
'["Posada Rural", "Desayuno", "Comida", "Productores + Caminatas + Cocina", "Kilo de Maíz Criollo para Llevar"]'::jsonb, 
'{"no_incluye": ["Vuelo", "Alcohol"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1601369324707-160dcbf128a1?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-mole-poblano-conventual', 'Ruta del Mole Poblano y la Cocina Conventual', 'Rutas gastronómicas', 'Puebla', 7400.00, 'MXN', true, 
'La cocina poblana es una de las tradiciones gastronómicas más importantes y documentadas de México. Muchos de sus platillos surgieron en las cocinas conventuales.', 
'["Hotel Boutique en Puebla", "Desayuno", "2 Comidas", "2 Conventos + Cocinera + Productor"]'::jsonb, 
'{"no_incluye": ["Vuelo a Puebla", "Alcohol"]}'::jsonb, 2,
'["https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

-- CATEGORÍA 3: RUTAS DE CAFÉ (ID 3)
('ruta-cafe-veracruz-coatepec', 'Ruta del Café de Veracruz: Coatepec, Xico, Coscomatepec', 'Rutas gastronómicas', 'Veracruz', 9230.00, 'MXN', true, 
'La zona cafetalera del centro de Veracruz produce algunos de los cafés de altura más reconocidos del país gracias a sus suelos volcánicos.', 
'["Hotel Boutique", "Desayuno", "2 Comidas", "2 Fincas + Tostadora", "Cupping", "Transporte desde Xalapa"]'::jsonb, 
'{"no_incluye": ["Vuelo o Autobús"]}'::jsonb, 3,
'["https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('ruta-cafe-coatepec-pluma', 'Ruta del Café en Coatepec o Pluma Hidalgo', 'Rutas gastronómicas', 'Veracruz / Oaxaca', 10470.00, 'MXN', true, 
'México fue durante décadas uno de los principales productores de café del mundo y actualmente mantiene algunas de las regiones cafetaleras de especialidad más importantes.', 
'["Hospedaje en finca o cabaña boutique", "Desayuno", "2 Comidas", "Caminata por cafetales", "Recorrido por el beneficio de café", "Cata y cupping profesional", "Tostado de tu propio lote (250 g para llevar)", "Transporte desde Xalapa o Pochutla"]'::jsonb, 
'{"no_incluye": ["Vuelo o autobús", "Compras personales"]}'::jsonb, 3,
'["https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

-- CATEGORÍA 4: RUTAS DE VINO Y QUESO (ID 4)
('ruta-queso-vino-queretaro', 'Ruta del Queso y Vino, Querétaro', 'Rutas gastronómicas', 'Querétaro', 13220.00, 'MXN', true, 
'Querétaro se ha consolidado como una de las regiones gastronómicas y vinícolas más importantes del país, combinando producción artesanal de quesos europeos con vinos del semidesierto.', 
'["Hotel Boutique", "Desayuno", "2 Comidas", "3 Vinícolas + 2 Queserías con Cata", "Sommelier"]'::jsonb, 
'{"no_incluye": ["Botellas o Quesos Adicionales", "Alcohol fuera de las Catas"]}'::jsonb, 4,
'["https://images.unsplash.com/photo-1528823872057-9c018a7a7553?q=80&w=1000&auto=format&fit=crop"]'::jsonb),

('valle-guadalupe-tres-casas', 'Valle de Guadalupe: tres casas boutique con sommelier', 'Rutas gastronómicas', 'Baja California', 15580.00, 'MXN', true, 
'El Valle de Guadalupe produce actualmente más del 80% del vino mexicano y se ha consolidado como la región vinícola más importante del país.', 
'["Hotel de viñedo", "Desayuno", "Visita técnica a 3 vinícolas boutique", "Cata de 12 vinos", "2 Comidas (incluyendo restaurante en viñedo)", "Sommelier privado", "Transporte desde Tijuana o Ensenada"]'::jsonb, 
'{"no_incluye": ["Vuelo", "Botellas adicionales", "Compras personales"]}'::jsonb, 4,
'["https://images.unsplash.com/photo-1599509221192-5a9f7f37ca2a?q=80&w=1000&auto=format&fit=crop"]'::jsonb);

-- =====================================================================================
-- 6. INSERTAR DETALLES MUNDIAL (FIFA) CON IMÁGENES ACTUALIZADAS
-- =====================================================================================
INSERT INTO public.fifa_experiences_rutae (title, subtitle, description, items, image_url, order_index) VALUES

('Estadios y Museos', 'Recorridos Históricos', 'Visitas guiadas a los templos del fútbol y acceso a zonas restringidas.', 
'["Visitas guiadas a estadios FIFA y campos históricos", "Acceso a vestidores y zonas VIP (fotos y experiencias interactivas)", "Recorridos por museos de fútbol y exhibiciones temáticas"]'::jsonb, 
'https://images.unsplash.com/photo-1518605368461-1e1e38ce8058?q=80&w=1000&auto=format&fit=crop', 1),

('Fan Experiences', 'Interacción Total', 'Zonas de realidad virtual y encuentros con leyendas del deporte.', 
'["Clínicas de fútbol y retos de habilidades", "Realidad virtual de partidos históricos", "Meet & greet con leyendas"]'::jsonb, 
'https://images.unsplash.com/photo-1592030581891-6ebac71d3af2?q=80&w=1000&auto=format&fit=crop', 2),

('Viewing Parties', 'Eventos en Vivo', 'Proyección de partidos en pantallas gigantes con ambiente temático.', 
'["Pantallas gigantes", "Trivia y juegos recreativos", "Catering temático y snacks"]'::jsonb, 
'https://images.unsplash.com/photo-1614632537197-38a4705f4649?q=80&w=1000&auto=format&fit=crop', 3),

('Cultura y Ciudad', 'Recorridos Urbanos', 'Explora el lado futbolero de las sedes mundialistas.', 
'["Street football tours", "Bares deportivos icónicos", "Arte urbano y murales de fútbol"]'::jsonb, 
'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=1000&auto=format&fit=crop', 4),

('Experiencias educativas', 'Historia del fútbol y estrategias de juego', 'Descubre más acerca del fútbol y domina la cancha.', 
'["Talleres tácticos", "Trivia con premios", "Historia de los mundiales"]'::jsonb, 
'https://images.unsplash.com/photo-1508344928928-7137b29de218?q=80&w=1000&auto=format&fit=crop', 5);