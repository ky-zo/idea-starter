FROM oven/bun:1.3.14

WORKDIR /app

COPY package.json ./
RUN bun install --production

COPY src ./src

ENV NODE_ENV=production
ENV PORT=3001

USER bun
EXPOSE 3001

CMD ["bun", "src/index.ts"]

