A custom full-stack Slack bot running on an independent backend that connects via Socket Mode to deliver diagnostics, utilities, and live internet API data.

[![Watch the Demo Video] https://imgur.com/a/ggFf5sN 

Features & Commands Demonstrated

`/dsb-test` - A diagnostic sanity check that instantly verifies the live connection between Slack and our remote server.
`/dsb-catfact` - Leverages native Node.js asynchronous network requests to fetch and format a random cat fact from a public API.
`/dsb-joke` - Hits a live joke API to securely retrieve a random setup and punchline, sending the humor directly into the channel.
`/whoami` - A structural utility tool that extracts user metadata from the incoming Slack payload to echo back your specific username, user ID, and channel context.

Technical Architecture & How It Works

The 24/7 Production Engine
To transition the bot from a temporary local script to a resilient, permanent tool, it is deployed onto a remote **Nest Linux container** running **Node.js (v24)**. Instead of running it raw in a terminal window, the process is entirely managed by a custom background **`systemd` daemon service**:

Automated Failure Recovery: If the application crashes due to an unhandled exception or a network drop, `systemd` catches it and instantly revives the process.
Boot Persistence: If the underlying Nest infrastructure reboots, Linux automatically spawns the bot service immediately upon startup.
