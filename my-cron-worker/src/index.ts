
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === "/status") {
      const list = await env.SCHEDULES.list()
      return new Response(JSON.stringify(list.keys), {
        headers: { "content-type": "application/json" }
      })
    }

    if (url.pathname === "/send" && request.method === "POST") {
      const body = await request.json()
      const id = body.id || crypto.randomUUID()
      await env.SCHEDULES.put(id, JSON.stringify(body))
      return new Response("scheduled")
    }

    if (url.pathname === "/cancel" && request.method === "POST") {
      const body = await request.json()
      await env.SCHEDULES.delete(body.id)
      return new Response("deleted")
    }

    return new Response("ok")
  },

  async scheduled(event, env) {
    const list = await env.SCHEDULES.list()

    for (const item of list.keys) {
      const data = JSON.parse(await env.SCHEDULES.get(item.name))
      const time = new Date(data.time).getTime()

      if (Date.now() >= time) {
        await fetch(env.EMAIL_API_BASE, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data.emailData)
        })

        await env.SCHEDULES.delete(item.name)
      }
    }
  }
}
