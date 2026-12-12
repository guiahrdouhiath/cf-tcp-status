import { connect } from 'cloudflare:sockets';

export default {
  async fetch(_request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    };

    let online = false;
    const hostname = env.TARGET_HOST || 'example.com';
    const port = parseInt(env.TARGET_PORT || '25565', 10);
    const socket = connect({ hostname, port });
    try {
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 2500));
      await Promise.race([socket.opened, timeout]);
      online = true;
    } catch (_) {
    } finally {
      try { await socket.close(); } catch (_) {}
    }

    return new Response(JSON.stringify({ online }), { headers: cors });
  }
};
