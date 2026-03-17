
async function run() {

  const body = {
    id: "demo",
    time: new Date(Date.now() + 60000).toISOString(),
    emailData: {
      subject: "Test message",
      bodyMessage: "Hello from scheduler"
    }
  }

  const res = await fetch("https://YOUR-WORKER.workers.dev/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  })

  console.log(await res.text())
}

run()
