-- Yunta · seed (se aplica con execute_sql después de las migraciones 001 y 002)
-- 1) 60 founders de ejemplo (es_respaldo = true), generados por reglas, sin LLM y sin datos reales.
-- 2) Sus fichas (fuente = 'respaldo') armadas con plantillas según rol, intereses, estilo y dedicación.
-- 3) Contacto ficticio y honesto para los bots ("perfil de ejemplo").
-- 4) 25 ítems reales del feed (páginas oficiales; fecha_cierre null si no está verificada).
-- 5) 200 ticks del bot para que la portada nazca con matches y equipos, con la historia repartida en el tiempo.
-- Es idempotente en perfiles, fichas y feed (on conflict do nothing). El paso 5 suma actividad cada vez que se corre.

-- ============================================================
-- 1. Founders de ejemplo
-- ============================================================
with nombres as (
  select array[
    'Camila','Tomás','Valentina','Sebastián','Javiera','Diego','Catalina','Martín','Fernanda','Joaquín',
    'Constanza','Nicolás','Antonia','Felipe','Francisca','Ignacio','Isidora','Cristóbal','Josefa','Agustín',
    'Trinidad','Lucas','Florencia','Gabriel','Daniela','Maximiliano','Macarena','Rodrigo','Paula','Andrés',
    'Sofía','Pablo','Amanda','Bastián','Carolina','Gonzalo','Valeria','Esteban','Martina','Cristian',
    'Emilia','Álvaro','Rocío','Renato','Bárbara','Jorge','Ignacia','Hugo','Pía','Simón',
    'Consuelo','Claudio','Antonella','Iván','Magdalena','Rafael','Belén','Emilio','Dominga','Elisa'
  ] as n
),
base as (
  select g,
    nombres.n[g] as nombre,
    (array['tecnico','producto','comercial','tecnico','diseno','comercial','tecnico','producto','diseno','tecnico'])
      [1 + (g - 1) % 10] as rol,
    (array['nunca','una','varias','ahora','nunca','una'])[1 + (hashtext('emp' || g) & 2147483647) % 6] as emprendio,
    (array['hackathon','part_time','full_time','part_time'])[1 + (hashtext('ded' || g) & 2147483647) % 4] as dedicacion,
    (array['rapido','planificar','depende'])[1 + (hashtext('est' || g) & 2147483647) % 3] as estilo,
    (array['cofounder','hackathon','sumarme','cofounder','hackathon'])[1 + (hashtext('bus' || g) & 2147483647) % 5] as busca_tipo,
    (array['ia','fintech','salud','educacion','clima','ia'])[1 + (hashtext('i1' || g) & 2147483647) % 6] as i1,
    case when g % 3 <> 0
      then (array['ia','fintech','salud','educacion','clima','otro'])[1 + (hashtext('i2' || g) & 2147483647) % 6]
    end as i2,
    (hashtext('var' || g) & 2147483647) % 3 as v3,
    (hashtext('frs' || g) & 2147483647) % 2 as v2
  from generate_series(1, 60) g
  cross join nombres
),
armado as (
  select b.*,
    array[b.i1]
      || case when b.i2 is not null and b.i2 <> b.i1 then array[b.i2] else '{}'::text[] end
      || case when b.g % 4 = 0 and b.i1 <> 'ia' and coalesce(b.i2, '') <> 'ia' then array['ia'] else '{}'::text[] end
      as intereses,
    case b.rol
      when 'tecnico'   then case b.v3 when 0 then array['comercial'] when 1 then array['comercial','diseno'] else array['producto','comercial'] end
      when 'comercial' then case b.v3 when 0 then array['tecnico']   when 1 then array['tecnico','diseno']   else array['tecnico','producto'] end
      when 'producto'  then case b.v3 when 0 then array['tecnico']   when 1 then array['tecnico','diseno']   else array['diseno','comercial'] end
      else                  case b.v3 when 0 then array['tecnico']   when 1 then array['tecnico','producto'] else array['producto','comercial'] end
    end as roles_raw,
    case b.i1
      when 'ia' then 'IA aplicada' when 'fintech' then 'fintech' when 'salud' then 'salud digital'
      when 'educacion' then 'educación' when 'clima' then 'clima y energía' else 'retail' end as interes_txt
  from base b
),
listo as (
  select a.*,
    a.roles_raw as busca_roles,
    case a.roles_raw[1]
      when 'tecnico' then 'técnico' when 'comercial' then 'comercial'
      when 'producto' then 'de producto' else 'de diseño' end as busca_adj,
    case a.rol
      when 'tecnico' then 'técnico' when 'comercial' then 'comercial'
      when 'producto' then 'de producto' else 'de diseño' end as rol_adj
  from armado a
)
insert into public.profiles
  (id, nombre, rol, emprendio, dedicacion, intereses, estilo, busca_tipo, busca_roles, frase, es_respaldo)
select
  md5('yunta-bot-' || f.g)::uuid,
  f.nombre, f.rol, f.emprendio, f.dedicacion, f.intereses, f.estilo, f.busca_tipo, f.busca_roles,
  case f.busca_tipo
    when 'cofounder' then
      case f.v2
        when 0 then format('Busco cofounder %s para una startup de %s. La idea puede cambiar; quiero a la persona correcta.', f.busca_adj, f.interes_txt)
        else        format('Quiero construir algo serio en %s y me falta alguien %s que se la juegue.', f.interes_txt, f.busca_adj)
      end
    when 'hackathon' then
      case f.v2
        when 0 then format('Voy a la próxima hackathon y me falta alguien %s. Me mueve %s.', f.busca_adj, f.interes_txt)
        else        format('Armo equipo para una hackathon de %s: necesito un perfil %s con ganas de terminar algo.', f.interes_txt, f.busca_adj)
      end
    else
      case f.v2
        when 0 then format('Quiero sumarme a un equipo de %s al que le falte alguien %s.', f.interes_txt, f.rol_adj)
        else        format('Tengo tiempo y ganas: me sumo a un equipo en %s donde falte un perfil %s.', f.interes_txt, f.rol_adj)
      end
  end,
  true
from listo f
on conflict (id) do nothing;

-- ============================================================
-- 2. Fichas de los founders de ejemplo (plantillas, fuente = 'respaldo')
-- ============================================================
with p as (
  select pr.*,
    (hashtext('card' || pr.id::text) & 2147483647) % 3 as v3,
    (hashtext('pod'  || pr.id::text) & 2147483647) % 6 as v6,
    case pr.intereses[1]
      when 'ia' then 'IA aplicada' when 'fintech' then 'fintech' when 'salud' then 'salud digital'
      when 'educacion' then 'educación' when 'clima' then 'clima y energía' else 'retail' end as interes_txt,
    case pr.emprendio
      when 'nunca' then 'Es su primera vez emprendiendo'
      when 'una' then 'Ya emprendió una vez'
      when 'varias' then 'Ha emprendido varias veces'
      else 'Hoy tiene una startup andando' end as exp_txt,
    case pr.rol
      when 'tecnico'   then array['Prototipos en horas','Backend y datos','IA aplicada','Deploy sin drama','Automatización','Integraciones con APIs']
      when 'comercial' then array['Ventas consultivas','Red de contactos','Pitch que convence','Alianzas','Primeros clientes','Negociación']
      when 'producto'  then array['Descubrimiento con usuarios','Priorizar sin miedo','Métricas','Roadmaps cortos','Specs claras','Experimentos rápidos']
      else                  array['UI clara','Prototipos en Figma','Investigación con usuarios','Identidad de marca','Design systems','Storytelling visual']
    end as pool
  from public.profiles pr
  where pr.es_respaldo
)
insert into public.founder_cards (profile_id, resumen, superpoderes, estilo, busca, alertas, fuente)
select
  p.id,
  format(
    case p.rol
      when 'tecnico' then (array[
        '%1$s programa de punta a punta y le gusta poner cosas en manos de usuarios reales. %3$s y quiere construir en %2$s.',
        '%1$s es de quienes arman el prototipo en una noche. %3$s; su foco está en %2$s.',
        '%1$s se mueve cómodo entre datos, backend y producto. %3$s y le atrae %2$s.'])[p.v3 + 1]
      when 'comercial' then (array[
        '%1$s abre puertas y conversa con clientes desde el día uno. %3$s y quiere vender algo de %2$s.',
        '%1$s convierte una idea en una propuesta por la que alguien quiere pagar. %3$s; le interesa %2$s.',
        '%1$s arma redes, consigue reuniones y no le teme al "no". %3$s y apunta a %2$s.'])[p.v3 + 1]
      when 'producto' then (array[
        '%1$s ordena el caos: entiende al usuario y decide qué construir primero. %3$s y le mueve %2$s.',
        '%1$s traduce problemas reales en un plan corto y claro. %3$s; quiere trabajar en %2$s.',
        '%1$s mide todo y prioriza sin miedo. %3$s y busca construir en %2$s.'])[p.v3 + 1]
      else (array[
        '%1$s hace que un producto se entienda en cinco segundos. %3$s y quiere diseñar para %2$s.',
        '%1$s piensa la experiencia completa, del primer paso al último botón. %3$s; le atrae %2$s.',
        '%1$s prototipa rápido y prueba con usuarios antes de opinar. %3$s y apunta a %2$s.'])[p.v3 + 1]
    end,
    p.nombre, p.interes_txt, p.exp_txt),
  array[p.pool[p.v6 + 1], p.pool[(p.v6 + 2) % 6 + 1], p.pool[(p.v6 + 4) % 6 + 1]],
  case p.estilo
    when 'rapido' then 'Lanza rápido y aprende con usuarios reales.'
    when 'planificar' then 'Planifica antes de construir y cuida los detalles.'
    else 'Se adapta: planifica lo crítico y prueba lo demás.' end,
  case p.busca_tipo
    when 'cofounder' then format('Busca cofounder con perfil %s para armar una startup.',
                                 array_to_string(array(select public.rol_label(x) from unnest(p.busca_roles) x), ' o '))
    when 'hackathon' then format('Busca perfil %s para la próxima hackathon.',
                                 array_to_string(array(select public.rol_label(x) from unnest(p.busca_roles) x), ' o '))
    else format('Quiere sumarse a un equipo que necesite perfil %s.', public.rol_label(p.rol)) end,
  array[
    case p.estilo
      when 'rapido' then 'Puede chocar con alguien que quiere todo planificado.'
      when 'planificar' then 'Puede frustrarse con cambios de rumbo de último minuto.'
      else 'Conviene acordar temprano cómo se toman las decisiones.' end,
    case p.dedicacion
      when 'hackathon' then 'Por ahora se compromete solo por una hackathon.'
      when 'full_time' then 'Va full-time y espera el mismo compromiso.'
      else 'Tiene tiempo part-time; conviene acordar horarios.' end
  ],
  'respaldo'
from p
on conflict (profile_id) do nothing;

-- ============================================================
-- 3. Contacto de los bots: honesto, sin links que apunten a personas reales
-- ============================================================
insert into public.profile_private (profile_id, link, contacto)
select pr.id, null, 'Perfil de ejemplo: no tiene contacto real'
from public.profiles pr
where pr.es_respaldo
on conflict (profile_id) do nothing;

-- ============================================================
-- 4. Feed: 25 ítems reales (páginas oficiales). fecha_cierre null = sin fecha verificada.
-- tags usa el mismo vocabulario que profiles.intereses (ia, fintech, salud, educacion, clima)
-- más alcance (chile, latam, global) y para quién (todos, tecnico, comercial, producto, diseno).
-- ============================================================
insert into public.feed_items (tipo, titulo, organizacion, url, fecha_cierre, tags, resumen) values
('convocatoria', 'Start-Up Chile: aceleración con capital sin participación', 'Start-Up Chile', 'https://startupchile.org', null,
  array['chile','latam','todos','ia','fintech','salud','educacion','clima'],
  'La aceleradora pública de Chile entrega capital sin quedarse con acciones y te conecta con su red. Revisa la convocatoria abierta en su sitio.'),
('fondo', 'Corfo: fondos Semilla para emprendimientos innovadores', 'Corfo', 'https://www.corfo.cl', null,
  array['chile','todos','ia','fintech','salud','educacion','clima'],
  'Subsidios para validar y escalar emprendimientos con potencial de crecimiento. Las bases y fechas se publican en las convocatorias de Corfo.'),
('fondo', 'Sercotec: Capital Semilla Emprende', 'Sercotec', 'https://www.sercotec.cl', null,
  array['chile','todos','comercial'],
  'Fondo para poner en marcha un negocio con un plan de trabajo. Útil si tu equipo ya tiene un cliente claro.'),
('fondo', 'ANID: Startup Ciencia', 'ANID', 'https://anid.cl', null,
  array['chile','tecnico','salud','clima','ia'],
  'Financiamiento para startups de base científico-tecnológica. Calza si tu equipo trae investigación o tecnología propia.'),
('convocatoria', 'Y Combinator: postulación al próximo batch', 'Y Combinator', 'https://www.ycombinator.com/apply', null,
  array['global','todos','ia','fintech'],
  'La aceleradora más conocida del mundo acepta equipos en etapa temprana, incluso solo con la idea y el equipo.'),
('convocatoria', '500 Global: programas de aceleración', '500 Global', 'https://500.co', null,
  array['global','latam','todos','fintech'],
  'Fondo y aceleradora con historia en LatAm. Revisa sus programas abiertos para startups en etapa temprana.'),
('convocatoria', 'Techstars: aceleradoras abiertas', 'Techstars', 'https://www.techstars.com/accelerators', null,
  array['global','todos','ia','salud','clima'],
  'Programas de aceleración temáticos en distintas ciudades. Filtra por industria para encontrar el tuyo.'),
('convocatoria', 'Google for Startups: programas y aceleradoras', 'Google for Startups', 'https://startup.google.com', null,
  array['global','latam','tecnico','ia'],
  'Programas, mentorías y créditos de Google Cloud para startups. Hay ediciones para Latinoamérica.'),
('convocatoria', 'Endeavor: red de emprendedores de alto impacto', 'Endeavor', 'https://endeavor.org', null,
  array['global','latam','chile','comercial','todos'],
  'Selecciona y acompaña a emprendedores que ya están escalando. Para equipos con tracción.'),
('fondo', 'AWS Activate: créditos para startups', 'Amazon Web Services', 'https://aws.amazon.com/activate/', null,
  array['global','tecnico','ia'],
  'Créditos de nube, soporte técnico y capacitación para construir y escalar el producto.'),
('fondo', 'NVIDIA Inception: programa para startups de IA', 'NVIDIA', 'https://www.nvidia.com/en-us/startups/', null,
  array['global','tecnico','ia'],
  'Programa gratuito para startups que construyen con IA: beneficios técnicos, capacitación y visibilidad ante inversionistas.'),
('fondo', 'Microsoft for Startups', 'Microsoft', 'https://www.microsoft.com/en-us/startups', null,
  array['global','tecnico','ia'],
  'Créditos de Azure, herramientas y acceso a modelos de IA para equipos en etapa temprana.'),
('evento', 'EtMday: el encuentro de emprendimiento de Chile', 'Emprende tu Mente', 'https://etmday.cl', null,
  array['chile','todos','comercial'],
  'Uno de los eventos de emprendimiento más grandes de Chile. Buen lugar para conocer inversionistas y otros founders.'),
('hackathon', 'Devpost: hackatones abiertas', 'Devpost', 'https://devpost.com/hackathons', null,
  array['global','tecnico','diseno','producto','ia'],
  'Listado de hackatones online y presenciales, con premios. Filtra por tema y modalidad.'),
('hackathon', 'MLH: temporada de hackatones', 'Major League Hacking', 'https://mlh.io', null,
  array['global','tecnico','diseno','educacion'],
  'Calendario de hackatones estudiantiles en todo el mundo, muchas online. Ideal para armar equipo y probarse.'),
('hackathon', 'lablab.ai: hackatones de IA', 'lablab.ai', 'https://lablab.ai/event', null,
  array['global','tecnico','producto','ia'],
  'Hackatones online enfocadas en construir con modelos de IA, con equipos de todo el mundo.'),
('hackathon', 'ETHGlobal: hackatones y eventos', 'ETHGlobal', 'https://ethglobal.com/events', null,
  array['global','tecnico','fintech'],
  'Hackatones de Web3 y finanzas descentralizadas, presenciales y online.'),
('hackathon', 'Kaggle: competencias de datos e IA', 'Kaggle', 'https://www.kaggle.com/competitions', null,
  array['global','tecnico','ia','salud','clima'],
  'Competencias de ciencia de datos y machine learning, varias con premios. Sirve para probar a tu equipo técnico.'),
('evento', 'Supabase Launch Week', 'Supabase', 'https://supabase.com/launch-week', null,
  array['global','tecnico','producto'],
  'La semana en que Supabase lanza funciones nuevas, con hackathon asociada en varias ediciones.'),
('noticia', 'Novedades de Anthropic y Claude', 'Anthropic', 'https://www.anthropic.com/news', null,
  array['global','ia','tecnico','producto'],
  'Anuncios de modelos, investigación y productos de Anthropic.'),
('noticia', 'Novedades de OpenAI', 'OpenAI', 'https://openai.com/news/', null,
  array['global','ia','tecnico','producto'],
  'Anuncios de modelos y productos de OpenAI.'),
('noticia', 'Blog de Hugging Face', 'Hugging Face', 'https://huggingface.co/blog', null,
  array['global','ia','tecnico'],
  'Modelos abiertos, guías y novedades del ecosistema de IA open source.'),
('noticia', 'The Batch: resumen semanal de IA', 'DeepLearning.AI', 'https://www.deeplearning.ai/the-batch/', null,
  array['global','ia','todos','educacion'],
  'Resumen semanal de lo más importante en IA, explicado para no especialistas.'),
('noticia', 'LatamList: noticias de startups en Latinoamérica', 'LatamList', 'https://latamlist.com', null,
  array['latam','chile','todos','fintech','comercial'],
  'Rondas de inversión, lanzamientos y tendencias del ecosistema startup latinoamericano.'),
('noticia', 'LAVCA: capital de riesgo en Latinoamérica', 'LAVCA', 'https://www.lavca.org', null,
  array['latam','comercial','fintech','todos'],
  'Datos e informes sobre inversión de capital de riesgo en la región. Útil antes de salir a levantar capital.')
on conflict (url) do nothing;

-- ============================================================
-- 5. Arranque: 200 ticks del bot y la historia repartida en los últimos ~40 minutos
-- ============================================================
do $$
begin
  for i in 1..200 loop
    perform public.bot_tick();
  end loop;
end $$;

with r as (
  select id, row_number() over (order by id desc) as rn from public.eventos
)
update public.eventos e
set created_at = now() - (r.rn * interval '10 seconds')
from r
where r.id = e.id and e.created_at >= now() - interval '1 minute';
