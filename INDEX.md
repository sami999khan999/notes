# notes: the index

Learning notes and practice projects, organized by **what is being learned** —
not by which framework happens to be used.

That rule decides the ambiguous cases: `auth/jwt-next-django` is a Next + Django
app but lives under `auth/`, because the subject is JWT. `data/orm/prisma` is a
Next.js app but lives under `data/`, because the subject is Prisma.

## Layout

```
languages/    the language itself
dsa/          algorithms, complexity, problem solving
frontend/     client-side only
fullstack/    frameworks that span client and server
backend/      server frameworks
mobile/       native apps
data/         storage: sql, orm, cache, object storage
auth/         authentication, one folder per approach
devops/       containers and deployment
cms/          content management
```

## Index

### `languages/`
| Path | Notes |
|---|---|
| `javascript/` | fundamentals (parts 1–2 + recap), how-js-works, functions, arrays, DOM, async, data structures & modern operators, numbers, OOP (14 numbered sections), parcel |
| `typescript/ts-config/` | compiler config, module structure |
| `python/` | control flow, types, operators, strings, data structures, data manipulation, functions, OOP, exceptions, file handling, math |
| `php/fundamentals/` | syntax basics |

### `dsa/`
| Path | Notes |
|---|---|
| `algorithms/` | what algorithms are, why they matter |
| `complexity/` | time and space complexity |
| `leetcode/30-days-of-js/` | counters, array transformations, function transformations |

### `frontend/` — client-side React
| Path | Notes |
|---|---|
| `react/fundamentals/` | components, props, state |
| `react/hooks/` | useState, useEffect, useContext, useReducer, useRef, memo/ref/portals |
| `react/class-components/` | lifecycle & PureComponent, list rendering & forms, error boundaries / HOC / render props / context |
| `react/routing/react-router/` | routing |
| `react/state/redux-vanilla-js/` | Redux without React bindings |
| `react/libraries/react-hook-form/` | forms — controlled, async, Zod resolver |
| `react/libraries/zod/` | schema validation |
| `react/libraries/framer-motion/` | animation |

### `fullstack/` — spans client and server
| Path | Notes |
|---|---|
| `next-js/fundamentals/` | routing, layouts, fonts |
| `next-js/cookie-management/` | cookies in server components and actions |
| `next-js/dynamic-color/` | theming with context |
| `next-js/orpc/` | typed RPC — server procedures + client |

### `backend/`
| Path | Notes |
|---|---|
| `django/fundamentals/` | apps, templates, static files, models |
| `django/rest-framework/` | DRF CRUD API |
| `laravel/fundamentals/` | routing, controllers, Blade |
| `laravel/crud/` | REST API with form requests |
| `nestjs/fundamentals/` | modules, controllers, DTOs |
| `nodejs/fundamentals/` | core modules, filesystem |
| `nodejs/http-server/` | HTTP server from scratch |

### `mobile/`
| Path | Notes |
|---|---|
| `react-native/fundamentals/` | Expo Router, tabs, themed components |

### `data/`
| Path | Notes |
|---|---|
| `sql/mysql/core-commands/` | databases, tables, CRUD |
| `sql/mysql/querying-data/` | filtering, sorting, grouping, aggregates |
| `sql/sqlite/` | SQLite from Python |
| `orm/prisma/` | schema, migrations, relations — Next.js API routes |
| `orm/drizzle/` | schema, migrations — Express |
| `cache/redis/data-types/` | strings, lists, sets, sorted sets, hashes, JSON, streams, pub/sub, geospatial |
| `cache/redis/caching/` | caching layer over an API |
| `object-storage/s3-django-next/` | S3 uploads — Django backend, Next frontend |

### `auth/`
| Path | Stack |
|---|---|
| `authjs-nextjs/` | Auth.js + Next |
| `better-auth-nextjs-django/` | **empty — not started yet** |
| `firebase-react/` | Firebase + React/Vite |
| `jwt-next-django/` | JWT — Next frontend, Django backend |
| `jwt-next-node/` | JWT — Next frontend, Express + Drizzle backend |

### `devops/` and `cms/`
| Path | Notes |
|---|---|
| `devops/docker/hello/` | minimal Dockerfile |
| `devops/docker/react/` | containerized React app |
| `devops/docker/react-compose/` | same, via docker compose |
| `cms/wordpress/fundamentals/` | WordPress via docker compose |

## Conventions

- Folder names are **kebab-case**, everywhere.
- Inside a technology folder, drop the redundant prefix — `backend/django/fundamentals`, not `backend/django/django-fundamentals`.
- Dependencies and build output are **not** committed. One `.gitignore`, at the root.
- Note that `*.sql` is deliberately **not** ignored — the MySQL notes in `data/sql/mysql/` are `.sql` files.
