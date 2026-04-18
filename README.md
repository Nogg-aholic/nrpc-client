# nRPC Client Example

This example shows a small client consuming the generated `DemoApi` contract from the Bun server example.

It demonstrates two calling styles against the same generated surface:

- binary RPC calls through `POST /rpc`
- generated synthetic HTTP route calls

## What This Example Covers

The client imports the generated contract and attaches a caller to the reflected surface.

The entrypoint is [nRPCExamples/nrpc-client/src/client.ts](src/client.ts).

It exercises these methods:

- `math.add`
- `math.summarize`
- `greetings.hello`
- `coverage.roundTrip`

The `coverage.roundTrip` example is intentionally broad. It sends and receives values that matter for `nRPC` transport coverage, including:

- `Date`
- `Map`
- `Set`
- tuples
- discriminated unions
- `bigint`
- multiple typed array variants

## Binary RPC Path

The client creates a fetch-based RPC caller with:

- endpoint: `http://127.0.0.1:5051/rpc`
- await event code: `0x11`
- return event code: `0x12`

It then attaches that caller to the generated RPC definition and invokes methods directly from the typed surface.

That gives the example the ergonomic shape you actually want at the callsite:

- `apiRpcSurface.math.add(7, 35)`
- `apiRpcSurface.greetings.hello("Bun", true)`
- `apiRpcSurface.coverage.roundTrip(coverageInput)`

## Synthetic Route Path

The same example also builds a synthetic route caller from the generated HTTP route manifest.

That demonstrates that the same generated contract can support:

- JSON-shaped route calls
- binary route calls
- direct binary RPC calls

without rewriting the method surface by hand.

## Relationship To The Server Example

This client is meant to run against [nRPCExamples/nrpc-bun-server](../rpc-bun-server).

The server example owns the source `DemoApi` implementation and the generation step. Its generator copies the generated contract into this client example so both sides use the same contract artifact.

## Run It

Start the server first in [nRPCExamples/nrpc-bun-server](../rpc-bun-server):

```bash
bun run generate
bun run dev
```

Then run this client example:

```bash
bun run client
```

The client logs the results from both:

- direct binary RPC calls
- synthetic JSON and binary route calls

## Why This Example Matters

This example is the consumer-side counterpart to the Bun server example.

It shows that once you have a generated contract, you can keep one typed method surface and choose how to transport calls over it, instead of hand-maintaining separate client wrappers for binary RPC and route-shaped access.
