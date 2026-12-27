# La caja de 369 (v1)

Las cuentas del taller dentro del panel: trabajos y consultas con estados, gastos con fijos, el tablero con la meta y los números del mes. **La usa y la ve solo Nico.** Cris sigue cargando la galería igual que siempre.

## Pantallas

| Ruta | Qué es |
|------|--------|
| `/admin/caja/login` | Entrada con mail y clave de Nico (usuario de Supabase) |
| `/admin/caja` | Tablero: meta del mes, semana, lo de hoy, plata por cobrar, botones + Trabajo / + Gasto |
| `/admin/caja/trabajos` | Lista con filtros por etapa; `/nuevo` y `/[id]` son la ficha |
| `/admin/caja/gastos` | Gastos del mes + fijos para confirmar |
| `/admin/caja/numeros` | Resultado, ticket, por servicio ($/hora), por origen, consultas vs cerrados, vs. mes anterior |
| `/admin/caja/ajustes` | Metas y gastos fijos |

Etapas de una ficha: consulta → agendado → en el taller → entregado, o perdido (con motivo). **Facturado** = trabajos entregados en el mes (por fecha de entrega) a su precio final.

## Cómo está protegida

La caja **no usa** la clave compartida del panel ni la `service_role`. Nico entra con un usuario de Supabase y cada consulta viaja con **su** sesión; la base decide:

1. **Base (RLS):** todas las tablas `caja_*` tienen RLS y una sola política: `caja_es_admin()` (el usuario está en `caja_admins`). Sin sesión (anon) no hay acceso a nada. Un usuario cualquiera de Supabase que no esté en `caja_admins` tampoco lee ni escribe.
2. **Servidor:** cada página y cada acción llama a `requireCaja()` / `requireCajaAccion()` (`src/lib/caja/auth.ts`), que además confirma con la base que el usuario es administrador antes de consultar.
3. **Interfaz:** el botón "Caja" del panel solo aparece en un navegador donde Nico ya entró a la caja. Cris entra con la clave del panel, no tiene sesión de Supabase: no ve el botón, las rutas lo mandan al login de la caja y, aunque forzara algo, la base le niega los datos.

Cris no cambia nada: el panel de galería, su clave y sus rutas quedan intactos.

## Qué se creó

- `supabase/migracion-caja-v1.sql` — solo cosas nuevas, todas con prefijo `caja_`: tablas `caja_admins`, `caja_config`, `caja_trabajos`, `caja_gastos_fijos`, `caja_gastos`; funciones `caja_es_admin()` y `caja_tocar_actualizado()`; políticas RLS; fijos de partida (Sueldos $2.600.000, Videos $400.000, Wifi sin monto) y la meta de $4.000.000/mes.
- Código: `src/lib/caja/` (cuentas y sesión), `src/app/admin/caja/` (pantallas y acciones), `src/app/api/caja/` (login, logout, renovar sesión), `src/styles/caja.css`.
- Los botones de servicio salen de `src/data/servicios.ts` (fuente única): si cambia un precio ahí, cambia en la caja.

## Cómo se da de alta a Nico (una sola vez)

1. En Supabase → **SQL Editor**, correr todo `supabase/migracion-caja-v1.sql`.
2. En Supabase → **Authentication → Users → Add user**: mail de Nico y una clave larga propia (tildar "Auto Confirm User"). Si el proyecto es solo de 369, conviene desactivar "Allow new users to sign up" (Authentication → Providers → Email). Si lo comparte otra app con usuarios propios, **no lo toques**: no hace falta, porque aunque exista otra cuenta, la base solo deja pasar a los que están en `caja_admins`.
3. En el **SQL Editor**:
   ```sql
   insert into caja_admins (user_id)
   select id from auth.users where email = 'MAIL-DE-NICO-ACÁ';
   ```
4. En las variables del servidor (Hostinger, junto a las que ya hay) agregar `SUPABASE_ANON_KEY` (Supabase → Settings → API → clave `anon`/pública). `SUPABASE_URL` ya existe. Redeploy.
5. Entrar a `/admin/caja/login`.

Para sacarle el acceso a alguien: `delete from caja_admins where user_id = '…';`.

## Pendiente para una v2

Ficha de cada cliente con historial, marca de reseña pedida, seguimiento de consultas sin respuesta a los 3 días, vista de solo lectura para el tío y exportar a Excel.
