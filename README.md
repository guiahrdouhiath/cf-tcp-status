# cf-tcp-status

Cloudflare Worker that opens a TCP connection (`cloudflare:sockets`) to check whether a host and port are reachable, then returns JSON. Built for a Minecraft Bedrock server status badge, though it does not speak the Bedrock/NetherNet protocol.

## Response

```json
{ "online": true }
```

`Cache-Control: no-store` and `Access-Control-Allow-Origin: *` are set on the response. Timeout is `2500` ms.

## Environment variables

Set these in Cloudflare Workers (**Settings -> Variables and Secrets**):

- `TARGET_HOST` hostname to connect to (defaults to `example.com`)
- `TARGET_PORT` TCP port (defaults to `25565`)

## Limits

- Checks TCP handshake only, not whether Minecraft accepts players.
- Bedrock uses NetherNet: HTTP(S) signaling over TCP, then WebRTC gameplay over UDP. This worker only checks TCP reachability and does not send signaling requests.

## License

MIT see `LICENSE`.

---

# cf-tcp-status (RU)

Cloudflare Worker, который открывает TCP-соединение (`cloudflare:sockets`), проверяет доступность хоста и порта и отдаёт JSON. Сделан для плашки статуса сервера Minecraft Bedrock, но протокол Bedrock/NetherNet не разбирает.

## Ответ

```json
{ "online": true }
```

В заголовках выставлены `Cache-Control: no-store` и `Access-Control-Allow-Origin: *`. Таймаут `2500` мс.

## Переменные окружения

Задаются в Cloudflare Workers (**Settings -> Variables and Secrets**):

- `TARGET_HOST`  хост для подключения (по умолчанию `example.com`)
- `TARGET_PORT`  TCP-порт (по умолчанию `25565`)

## Ограничения

- Проверяется только TCP-рукопожатие, а не вход в игру.
- В Bedrock используется NetherNet: HTTP(S)-сигналинг по TCP, затем игровой трафик WebRTC по UDP. Воркер проверяет только доступность TCP-порта и не шлёт запросы сигналинга.

## Лицензия

MIT см. `LICENSE`.
