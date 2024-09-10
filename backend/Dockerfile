FROM node:lts-alpine AS base
RUN corepack enable
COPY . /app
WORKDIR /app
ARG CI=

FROM base AS prod-deps
RUN --mount=type=cache,id=npm,target=/npm/store CI=${CI} npm --filter backend install --loglevel warn --prod 

FROM prod-deps AS build
RUN --mount=type=cache,id=npm,target=/npm/store CI=${CI} npm --filter backend install --loglevel warn
RUN npm --filter backend exec prisma generate
RUN npm --filter backend run build

FROM node:lts-alpine AS backend
COPY --from=prod-deps /app/node_modules/ /app/node_modules
COPY --from=prod-deps /app/backend/node_modules/ /app/backend/node_modules
COPY --from=build /app/backend/dist /app/backend/dist
COPY --from=build /app/backend/node_modules/.prisma /app/backend/node_modules/.prisma
WORKDIR /app/backend
CMD [ "node", "dist/backend/src/main" ]
