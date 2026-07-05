# devlopement stage

FROM oven/bun AS devlopemnt

WORKDIR /app

COPY . .

COPY package*.json /

RUN bun i

ENV DISABLE_ESLINT_PLUGIN=true
ENV FAST_REFRESH=false
ENV WDS_SOCKET_PORT=3000
ENV BROWSER=None

EXPOSE 3000

CMD [ "bun","dev" ]

# production stage