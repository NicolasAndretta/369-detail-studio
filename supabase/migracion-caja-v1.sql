-- ============================================================
-- 369 Detail — La caja (v1): trabajos, consultas y gastos
-- Correr UNA VEZ en Supabase → SQL Editor → New query.
--
-- Todo lo que crea lleva el prefijo caja_ (el proyecto puede ser
-- compartido con otra app). Solo agrega cosas nuevas: no toca
-- ninguna tabla existente.
--
-- Quién puede ver y usar la caja: SOLO los usuarios que estén en
-- caja_admins. Las políticas de abajo lo exigen en la base misma:
-- aunque alguien llegue a la API con una sesión válida, si no está
-- en esa lista no lee ni escribe nada.
-- El alta de Nico NO está acá: es un paso aparte (docs/CAJA.md).
-- ============================================================

-- ── Quién es administrador de la caja ───────────────────────
create table if not exists caja_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now()
);

-- ¿El usuario que hace el pedido es administrador de la caja?
-- security definer: así la política de caja_admins no se muerde la cola.
create or replace function caja_es_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.caja_admins where user_id = auth.uid());
$$;

revoke all on function caja_es_admin() from public, anon;
grant execute on function caja_es_admin() to authenticated;

-- Mantiene al día la columna actualizado_en
create or replace function caja_tocar_actualizado()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.actualizado_en = now();
  return new;
end;
$$;

-- ── Ajustes (una sola fila) ─────────────────────────────────
create table if not exists caja_config (
  id int primary key default 1 check (id = 1),
  meta_mensual bigint not null default 4000000 check (meta_mensual > 0),
  meta_semanal bigint not null default 1000000 check (meta_semanal > 0),
  actualizado_en timestamptz not null default now()
);

insert into caja_config (id) values (1) on conflict (id) do nothing;

drop trigger if exists caja_config_tocar on caja_config;
create trigger caja_config_tocar before update on caja_config
  for each row execute function caja_tocar_actualizado();

-- ── Trabajos y consultas: una ficha que cambia de estado ────
create table if not exists caja_trabajos (
  id uuid primary key default gen_random_uuid(),
  estado text not null default 'consulta'
    check (estado in ('consulta', 'agendado', 'en_taller', 'entregado', 'perdido')),
  cliente_nombre text not null check (length(btrim(cliente_nombre)) > 0),
  cliente_telefono text,
  auto_marca text,
  auto_modelo text,
  auto_anio int check (auto_anio is null or auto_anio between 1950 and 2100),
  patente text,
  servicio_slug text,
  servicio_nombre text,
  precio_lista bigint check (precio_lista is null or precio_lista >= 0),
  precio_final bigint check (precio_final is null or precio_final >= 0),
  origen text
    check (origen is null or origen in (
      'instagram', 'web', 'google_maps', 'recomendacion', 'ya_era_cliente',
      'agencia_empresa', 'promo', 'puerta', 'otro')),
  monto_cobrado bigint not null default 0 check (monto_cobrado >= 0),
  medio_pago text
    check (medio_pago is null or medio_pago in ('efectivo', 'transferencia', 'mercado_pago')),
  horas numeric(5, 1) check (horas is null or horas >= 0),
  hecho_por text check (hecho_por is null or hecho_por in ('nico', 'cris', 'los_dos')),
  motivo_perdida text
    check (motivo_perdida is null or motivo_perdida in (
      'caro', 'no_contesto', 'eligio_otro', 'fecha', 'otro')),
  fecha_consulta date not null default current_date,
  fecha_turno date,
  fecha_entrega date,
  notas text,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  -- Una consulta perdida tiene que decir por qué.
  constraint caja_trabajos_perdido_con_motivo
    check (estado <> 'perdido' or motivo_perdida is not null),
  -- Un trabajo entregado tiene fecha de entrega y precio.
  constraint caja_trabajos_entregado_completo
    check (estado <> 'entregado' or (fecha_entrega is not null and precio_final is not null))
);

create index if not exists caja_trabajos_estado_idx on caja_trabajos (estado);
create index if not exists caja_trabajos_entrega_idx on caja_trabajos (fecha_entrega);
create index if not exists caja_trabajos_turno_idx on caja_trabajos (fecha_turno);

drop trigger if exists caja_trabajos_tocar on caja_trabajos;
create trigger caja_trabajos_tocar before update on caja_trabajos
  for each row execute function caja_tocar_actualizado();

-- ── Gastos fijos (plantilla que se confirma cada mes) ───────
create table if not exists caja_gastos_fijos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (length(btrim(nombre)) > 0),
  categoria text not null
    check (categoria in ('sueldos', 'productos', 'videos', 'publicidad',
                         'servicios', 'arreglos', 'otros')),
  -- null = todavía sin monto (se completa al confirmar el mes)
  monto bigint check (monto is null or monto > 0),
  activo boolean not null default true,
  orden int not null default 0,
  creado_en timestamptz not null default now()
);

-- ── Gastos del mes ──────────────────────────────────────────
create table if not exists caja_gastos (
  id uuid primary key default gen_random_uuid(),
  fecha date not null default current_date,
  monto bigint not null check (monto > 0),
  categoria text not null
    check (categoria in ('sueldos', 'productos', 'videos', 'publicidad',
                         'servicios', 'arreglos', 'otros')),
  nota text,
  fijo_id uuid references caja_gastos_fijos (id) on delete set null,
  -- 'AAAA-MM' del mes que confirma un fijo (evita confirmarlo dos veces)
  periodo text check (periodo is null or periodo ~ '^[0-9]{4}-[0-9]{2}$'),
  creado_en timestamptz not null default now()
);

create index if not exists caja_gastos_fecha_idx on caja_gastos (fecha);
create unique index if not exists caja_gastos_fijo_periodo_uq
  on caja_gastos (fijo_id, periodo) where fijo_id is not null;

-- Fijos de partida (sueldos y videos con monto; wifi sin monto, lo carga Nico)
insert into caja_gastos_fijos (nombre, categoria, monto, orden)
select v.nombre, v.categoria, v.monto, v.orden
from (values
  ('Sueldos', 'sueldos', 2600000::bigint, 1),
  ('Videos', 'videos', 400000::bigint, 2),
  ('Wifi', 'servicios', null::bigint, 3)
) as v (nombre, categoria, monto, orden)
where not exists (select 1 from caja_gastos_fijos);

-- ── Seguridad: RLS en todo, solo administradores de la caja ─
alter table caja_admins enable row level security;
alter table caja_config enable row level security;
alter table caja_trabajos enable row level security;
alter table caja_gastos_fijos enable row level security;
alter table caja_gastos enable row level security;

-- Nadie anónimo toca nada
revoke all on caja_admins, caja_config, caja_trabajos, caja_gastos_fijos, caja_gastos
  from public, anon;
grant select, insert, update, delete
  on caja_config, caja_trabajos, caja_gastos_fijos, caja_gastos to authenticated;
-- caja_admins: solo lectura de la propia fila; el alta se hace desde el SQL Editor
grant select on caja_admins to authenticated;

drop policy if exists caja_admins_propia on caja_admins;
create policy caja_admins_propia on caja_admins
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists caja_config_admin on caja_config;
create policy caja_config_admin on caja_config
  for all to authenticated
  using (caja_es_admin()) with check (caja_es_admin());

drop policy if exists caja_trabajos_admin on caja_trabajos;
create policy caja_trabajos_admin on caja_trabajos
  for all to authenticated
  using (caja_es_admin()) with check (caja_es_admin());

drop policy if exists caja_gastos_fijos_admin on caja_gastos_fijos;
create policy caja_gastos_fijos_admin on caja_gastos_fijos
  for all to authenticated
  using (caja_es_admin()) with check (caja_es_admin());

drop policy if exists caja_gastos_admin on caja_gastos;
create policy caja_gastos_admin on caja_gastos
  for all to authenticated
  using (caja_es_admin()) with check (caja_es_admin());
