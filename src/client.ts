import {
  attachRpcCaller,
  createFetchRpcCaller,
  createSyntheticRouteCaller,
  type FetchRpcRequestContext,
  type SyntheticBinaryRequestContext,
  type SyntheticJsonRequestContext,
} from "@nogg-aholic/nrpc";
import { apiRpcDefinition, apiHttpRouteManifest } from "./upstreamProxy/demo-api.contract.js";
import { RPC_AWAIT_EVENT, RPC_RETURN_EVENT, SERVER_ORIGIN } from "./shared.js";

const coverageInput = {
  bigCounter: 1234567890123456789n,
  anything: { nested: ["ok", 42, true] },
  nothing: null,
  explicitlyUndefined: undefined,
  maybeLabel: "demo",
  createdAt: new Date("2026-04-18T12:00:00.000Z"),
  keyedTotals: new Map<number, string>([
    [1, "one"],
    [2, "two"],
  ]),
  scoreboard: {
    alpha: 10,
    beta: 20,
  },
  enabledStates: new Set(["standard", "express"] as const),
  pair: ["items", 2] as [string, number],
  mixedList: ["hello", 5, null],
  status: "express" as const,
  luckyNumber: 7 as const,
  pet: {
    kind: "cat" as const,
    livesLeft: 9,
  },
  typedArrays: {
    int8: new Int8Array([-1, 0, 1]),
    uint8: new Uint8Array([1, 2, 3]),
    uint8Clamped: new Uint8ClampedArray([0, 128, 255]),
    int16: new Int16Array([-1000, 1000]),
    uint16: new Uint16Array([1000, 2000]),
    int32: new Int32Array([-100000, 100000]),
    uint32: new Uint32Array([100000, 200000]),
    float32: new Float32Array([1.5, 2.5]),
    float64: new Float64Array([Math.PI, Math.E]),
    bigInt64: new BigInt64Array([1n, -2n]),
    bigUint64: new BigUint64Array([3n, 4n]),
  },
};

const rpcClientOptions = {
  endpoint: `${SERVER_ORIGIN}/rpc`,
  awaitEventCode: RPC_AWAIT_EVENT,
  returnEventCode: RPC_RETURN_EVENT,
  requestInitFactory: (context: FetchRpcRequestContext) => ({
    method: "POST",
    headers: {
      "content-type": "application/octet-stream",
      "x-demo-auth": "client-token",
      "x-nrpc-method": context.methodName,
    },
    body: Uint8Array.from(context.payload).buffer,
  }),
};
const callRpcEndpoint = createFetchRpcCaller(rpcClientOptions);

const apiRpcSurface = attachRpcCaller(apiRpcDefinition, callRpcEndpoint);


const syntheticCaller = createSyntheticRouteCaller({
  manifest: {
    ...apiHttpRouteManifest,
    routes: apiHttpRouteManifest.routes.map((route) => ({
      ...route,
      httpPath: `${SERVER_ORIGIN}${route.httpPath}`,
    })),
  },
  jsonRequestInitFactory: (context: SyntheticJsonRequestContext) => ({
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: "Bearer demo-json-token",
    },
    body: JSON.stringify({ args: context.args }),
  }),
  binaryRequestInitFactory: (context: SyntheticBinaryRequestContext) => ({
    method: "POST",
    headers: {
      "content-type": "application/octet-stream",
      authorization: "Bearer demo-binary-token",
    },
    body: Uint8Array.from(context.payload).buffer,
  }),
});

const addRpc = await apiRpcSurface.math.add(7, 35);
const sumRpc = await apiRpcSurface.math.summarize([3, 4, 5]);
const greetingRpc = await apiRpcSurface.greetings.hello("Bun", true);
const coverageRpc = await apiRpcSurface.coverage.roundTrip(coverageInput);
console.log("RPC add =>", addRpc);
console.log("RPC summarize =>", sumRpc);
console.log("RPC hello =>", greetingRpc);
console.log("RPC coverage =>", coverageRpc);
const addRoute = await syntheticCaller.callJson(apiRpcSurface.math.add, 7, 35);
const summaryRoute = await syntheticCaller.callJson(apiRpcSurface.math.summarize, [3, 4, 5]);
const greetingRoute = await syntheticCaller.callBinary(apiRpcSurface.greetings.hello, "Bun", true);
const coverageRoute = await syntheticCaller.callBinary(apiRpcSurface.coverage.roundTrip, coverageInput);


console.log("Route JSON add =>", addRoute);
console.log("Route JSON summarize =>", summaryRoute);
console.log("Route binary hello =>", greetingRoute);
console.log("Route binary coverage =>", coverageRoute);
