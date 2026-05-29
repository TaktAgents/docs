# Network Guard

**Network Guard** acts as an outgoing gatekeeper, ensuring your agents are only launched when the local machine matches specific network environment conditions.

Before launching an agent, Takt verifies the current public outgoing IP. If the address matches your blocked list, the agent command is never spawned.

## How it works

```mermaid
graph TD
    A[Schedule Trigger] --> B[Check Public IP]
    B --> C{Matches blocked list?}
    C -- Yes --> D[Skip Run & Log Blocked]
    C -- No --> E[Launch Agent Command]
```

## IP Echo Endpoints

Network Guard queries multiple public echo endpoints asynchronously to determine the outgoing IP, with fallback mechanisms if a service is down:
- `https://icanhazip.com`
- `https://api.ipify.org`
- `https://ifconfig.me/ip`

## Pre-flight Guarantee

Takt checks first, then launches. Never the other way around. If the network check times out or fails completely, the execution is skipped for safety.
