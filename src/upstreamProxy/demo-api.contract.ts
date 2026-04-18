// AUTO-GENERATED FILE. DO NOT EDIT.
import {
	NRPC_METHOD_CALLER,
	NRPC_METHOD_CODEC,
	NRPC_METHOD_REF,
	type HttpRouteManifest,
	type RpcMethodCodec,
	type RpcMethodCodecFromRef,
	type RpcMethodCallerFromCallable,
	type RpcMethodRefFromCallable,
	defineRpcMethodRef,
} from "@nogg-aholic/nrpc";
import {
	createGeneratedRpcMethodCodec,
	type GeneratedCodecShape,
} from "@nogg-aholic/nrpc/generated-codec-runtime";
const createRpcCodecRegistry = (entries: ReadonlyArray<readonly [string, RpcMethodCodec<any[], any>]>) => { const registry = new Map<string, RpcMethodCodec<any[], any>>(entries); return (methodName: string) => registry.get(methodName); };

export const apiRpcDefinition = {
	"coverage": {
		"roundTrip": defineRpcMethodRef(async function coverage_roundTrip(input: {
  bigCounter: bigint;
  anything: unknown;
  nothing: null;
  explicitlyUndefined: undefined;
  maybeLabel?: string;
  createdAt: Date;
  keyedTotals: Map<number, string>;
  scoreboard: Record<string, number>;
  enabledStates: Set<"standard" | "express">;
  pair: [string, number];
  mixedList: Array<null | string | number>;
  status: "standard" | "express";
  luckyNumber: 7;
  pet: {
    kind: "cat";
    livesLeft: number;
  } | {
    kind: "dog";
    favoriteToy: string;
  };
  typedArrays: {
    int8: Int8Array;
    uint8: Uint8Array;
    uint8Clamped: Uint8ClampedArray;
    int16: Int16Array;
    uint16: Uint16Array;
    int32: Int32Array;
    uint32: Uint32Array;
    float32: Float32Array;
    float64: Float64Array;
    bigInt64: BigInt64Array;
    bigUint64: BigUint64Array;
  };
}): Promise<{
  bigCounter: bigint;
  anything: unknown;
  nothing: null;
  explicitlyUndefined: undefined;
  maybeLabel?: string;
  createdAt: Date;
  keyedTotals: Map<number, string>;
  scoreboard: Record<string, number>;
  enabledStates: Set<"standard" | "express">;
  pair: [string, number];
  mixedList: Array<null | string | number>;
  status: "standard" | "express";
  luckyNumber: 7;
  pet: {
    kind: "cat";
    livesLeft: number;
  } | {
    kind: "dog";
    favoriteToy: string;
  };
  typedArrays: {
    int8: Int8Array;
    uint8: Uint8Array;
    uint8Clamped: Uint8ClampedArray;
    int16: Int16Array;
    uint16: Uint16Array;
    int32: Int32Array;
    uint32: Uint32Array;
    float32: Float32Array;
    float64: Float64Array;
    bigInt64: BigInt64Array;
    bigUint64: BigUint64Array;
  };
}> {
			const caller = (coverage_roundTrip as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof coverage_roundTrip>;
			if (!caller) {
				throw new Error("coverage.roundTrip cannot be invoked directly. Resolve it through your RPC caller.");
			}
			return caller(coverage_roundTrip as RpcMethodRefFromCallable<typeof coverage_roundTrip>, ...([input] as Parameters<typeof coverage_roundTrip>));
		}),
	},
	"greetings": {
		"hello": defineRpcMethodRef(async function greetings_hello(name: string, excited?: false | true): Promise<{
  message: string;
  createdAtIso: string;
}> {
			const caller = (greetings_hello as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof greetings_hello>;
			if (!caller) {
				throw new Error("greetings.hello cannot be invoked directly. Resolve it through your RPC caller.");
			}
			return caller(greetings_hello as RpcMethodRefFromCallable<typeof greetings_hello>, ...([name, excited] as Parameters<typeof greetings_hello>));
		}),
	},
	"math": {
		"add": defineRpcMethodRef(async function math_add(left: number, right: number): Promise<number> {
			const caller = (math_add as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof math_add>;
			if (!caller) {
				throw new Error("math.add cannot be invoked directly. Resolve it through your RPC caller.");
			}
			return caller(math_add as RpcMethodRefFromCallable<typeof math_add>, ...([left, right] as Parameters<typeof math_add>));
		}),
		"summarize": defineRpcMethodRef(async function math_summarize(values: Array<number>): Promise<{
  total: number;
  terms: Array<number>;
}> {
			const caller = (math_summarize as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof math_summarize>;
			if (!caller) {
				throw new Error("math.summarize cannot be invoked directly. Resolve it through your RPC caller.");
			}
			return caller(math_summarize as RpcMethodRefFromCallable<typeof math_summarize>, ...([values] as Parameters<typeof math_summarize>));
		}),
	},
};

const apiCodecShapeEntries: ReadonlyArray<readonly [string, { args: GeneratedCodecShape; result: GeneratedCodecShape }]> = [
	["coverage.roundTrip", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"bigCounter","shape":{"kind":"bigint"}},{"name":"anything","shape":{"kind":"unknown"}},{"name":"nothing","shape":{"kind":"null"}},{"name":"explicitlyUndefined","shape":{"kind":"undefined"}},{"name":"maybeLabel","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"createdAt","shape":{"kind":"date","policy":"iso-string"}},{"name":"keyedTotals","shape":{"kind":"map","key":{"kind":"primitive","primitive":"number","numericKind":"f64"},"value":{"kind":"primitive","primitive":"string"},"policy":"entries"}},{"name":"scoreboard","shape":{"kind":"record","value":{"kind":"primitive","primitive":"number","numericKind":"f64"}}},{"name":"enabledStates","shape":{"kind":"set","element":{"kind":"union","variants":[{"kind":"literal","value":"standard"},{"kind":"literal","value":"express"}]},"policy":"array"}},{"name":"pair","shape":{"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"},{"kind":"primitive","primitive":"number","numericKind":"f64"}]}},{"name":"mixedList","shape":{"kind":"array","element":{"kind":"union","variants":[{"kind":"null"},{"kind":"primitive","primitive":"string"},{"kind":"primitive","primitive":"number","numericKind":"f64"}]}}},{"name":"status","shape":{"kind":"union","variants":[{"kind":"literal","value":"standard"},{"kind":"literal","value":"express"}]}},{"name":"luckyNumber","shape":{"kind":"literal","value":7}},{"name":"pet","shape":{"kind":"discriminated-union","discriminator":"kind","variants":[{"tagValue":"cat","shape":{"kind":"object","properties":[{"name":"kind","shape":{"kind":"literal","value":"cat"}},{"name":"livesLeft","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}}]}},{"tagValue":"dog","shape":{"kind":"object","properties":[{"name":"kind","shape":{"kind":"literal","value":"dog"}},{"name":"favoriteToy","shape":{"kind":"primitive","primitive":"string"}}]}}]}},{"name":"typedArrays","shape":{"kind":"object","properties":[{"name":"int8","shape":{"kind":"typed-array","arrayType":"Int8Array"}},{"name":"uint8","shape":{"kind":"typed-array","arrayType":"Uint8Array"}},{"name":"uint8Clamped","shape":{"kind":"typed-array","arrayType":"Uint8ClampedArray"}},{"name":"int16","shape":{"kind":"typed-array","arrayType":"Int16Array"}},{"name":"uint16","shape":{"kind":"typed-array","arrayType":"Uint16Array"}},{"name":"int32","shape":{"kind":"typed-array","arrayType":"Int32Array"}},{"name":"uint32","shape":{"kind":"typed-array","arrayType":"Uint32Array"}},{"name":"float32","shape":{"kind":"typed-array","arrayType":"Float32Array"}},{"name":"float64","shape":{"kind":"typed-array","arrayType":"Float64Array"}},{"name":"bigInt64","shape":{"kind":"typed-array","arrayType":"BigInt64Array"}},{"name":"bigUint64","shape":{"kind":"typed-array","arrayType":"BigUint64Array"}}]}}]}]}, result: {"kind":"object","properties":[{"name":"bigCounter","shape":{"kind":"bigint"}},{"name":"anything","shape":{"kind":"unknown"}},{"name":"nothing","shape":{"kind":"null"}},{"name":"explicitlyUndefined","shape":{"kind":"undefined"}},{"name":"maybeLabel","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"createdAt","shape":{"kind":"date","policy":"iso-string"}},{"name":"keyedTotals","shape":{"kind":"map","key":{"kind":"primitive","primitive":"number","numericKind":"f64"},"value":{"kind":"primitive","primitive":"string"},"policy":"entries"}},{"name":"scoreboard","shape":{"kind":"record","value":{"kind":"primitive","primitive":"number","numericKind":"f64"}}},{"name":"enabledStates","shape":{"kind":"set","element":{"kind":"union","variants":[{"kind":"literal","value":"standard"},{"kind":"literal","value":"express"}]},"policy":"array"}},{"name":"pair","shape":{"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"},{"kind":"primitive","primitive":"number","numericKind":"f64"}]}},{"name":"mixedList","shape":{"kind":"array","element":{"kind":"union","variants":[{"kind":"null"},{"kind":"primitive","primitive":"string"},{"kind":"primitive","primitive":"number","numericKind":"f64"}]}}},{"name":"status","shape":{"kind":"union","variants":[{"kind":"literal","value":"standard"},{"kind":"literal","value":"express"}]}},{"name":"luckyNumber","shape":{"kind":"literal","value":7}},{"name":"pet","shape":{"kind":"discriminated-union","discriminator":"kind","variants":[{"tagValue":"cat","shape":{"kind":"object","properties":[{"name":"kind","shape":{"kind":"literal","value":"cat"}},{"name":"livesLeft","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}}]}},{"tagValue":"dog","shape":{"kind":"object","properties":[{"name":"kind","shape":{"kind":"literal","value":"dog"}},{"name":"favoriteToy","shape":{"kind":"primitive","primitive":"string"}}]}}]}},{"name":"typedArrays","shape":{"kind":"object","properties":[{"name":"int8","shape":{"kind":"typed-array","arrayType":"Int8Array"}},{"name":"uint8","shape":{"kind":"typed-array","arrayType":"Uint8Array"}},{"name":"uint8Clamped","shape":{"kind":"typed-array","arrayType":"Uint8ClampedArray"}},{"name":"int16","shape":{"kind":"typed-array","arrayType":"Int16Array"}},{"name":"uint16","shape":{"kind":"typed-array","arrayType":"Uint16Array"}},{"name":"int32","shape":{"kind":"typed-array","arrayType":"Int32Array"}},{"name":"uint32","shape":{"kind":"typed-array","arrayType":"Uint32Array"}},{"name":"float32","shape":{"kind":"typed-array","arrayType":"Float32Array"}},{"name":"float64","shape":{"kind":"typed-array","arrayType":"Float64Array"}},{"name":"bigInt64","shape":{"kind":"typed-array","arrayType":"BigInt64Array"}},{"name":"bigUint64","shape":{"kind":"typed-array","arrayType":"BigUint64Array"}}]}}]} }] as const,
	["greetings.hello", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}, result: {"kind":"object","properties":[{"name":"message","shape":{"kind":"primitive","primitive":"string"}},{"name":"createdAtIso","shape":{"kind":"primitive","primitive":"string"}}]} }] as const,
	["math.add", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"number","numericKind":"f64"},{"kind":"primitive","primitive":"number","numericKind":"f64"}]}, result: {"kind":"primitive","primitive":"number","numericKind":"f64"} }] as const,
	["math.summarize", { args: {"kind":"tuple","elements":[{"kind":"array","element":{"kind":"primitive","primitive":"number","numericKind":"f64"}}]}, result: {"kind":"object","properties":[{"name":"total","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"terms","shape":{"kind":"array","element":{"kind":"primitive","primitive":"number","numericKind":"f64"}}}]} }] as const,
] as const;

export const apiCodecEntries = apiCodecShapeEntries.map(([methodName, shape]) => [methodName, createGeneratedRpcMethodCodec(shape.args, shape.result)] as const);

export const apiCodecRegistry = createRpcCodecRegistry(apiCodecEntries as ReadonlyArray<readonly [string, RpcMethodCodec<any[], any>]>);

(apiRpcDefinition["coverage"]["roundTrip"] as any).__nrpcMethodName = "coverage.roundTrip";

(apiRpcDefinition["coverage"]["roundTrip"] as any)[NRPC_METHOD_REF] = true;

(apiRpcDefinition["coverage"]["roundTrip"] as any)[NRPC_METHOD_CODEC] = apiCodecRegistry("coverage.roundTrip") as RpcMethodCodecFromRef<typeof apiRpcDefinition["coverage"]["roundTrip"]>;

(apiRpcDefinition["greetings"]["hello"] as any).__nrpcMethodName = "greetings.hello";

(apiRpcDefinition["greetings"]["hello"] as any)[NRPC_METHOD_REF] = true;

(apiRpcDefinition["greetings"]["hello"] as any)[NRPC_METHOD_CODEC] = apiCodecRegistry("greetings.hello") as RpcMethodCodecFromRef<typeof apiRpcDefinition["greetings"]["hello"]>;

(apiRpcDefinition["math"]["add"] as any).__nrpcMethodName = "math.add";

(apiRpcDefinition["math"]["add"] as any)[NRPC_METHOD_REF] = true;

(apiRpcDefinition["math"]["add"] as any)[NRPC_METHOD_CODEC] = apiCodecRegistry("math.add") as RpcMethodCodecFromRef<typeof apiRpcDefinition["math"]["add"]>;

(apiRpcDefinition["math"]["summarize"] as any).__nrpcMethodName = "math.summarize";

(apiRpcDefinition["math"]["summarize"] as any)[NRPC_METHOD_REF] = true;

(apiRpcDefinition["math"]["summarize"] as any)[NRPC_METHOD_CODEC] = apiCodecRegistry("math.summarize") as RpcMethodCodecFromRef<typeof apiRpcDefinition["math"]["summarize"]>;

export const apiHttpRouteManifest: HttpRouteManifest = {
  "id": "api",
  "rootPath": [
    "api"
  ],
  "basePath": "",
  "protocolMode": "both",
  "routes": [
    {
      "methodName": "coverage.roundTrip",
      "pathParts": [
        "api",
        "coverage",
        "roundTrip"
      ],
      "httpPath": "/api/coverage/roundTrip",
      "codecLookupKey": "coverage.roundTrip",
      "protocolMode": "both"
    },
    {
      "methodName": "math.add",
      "pathParts": [
        "api",
        "math",
        "add"
      ],
      "httpPath": "/api/math/add",
      "codecLookupKey": "math.add",
      "protocolMode": "both"
    },
    {
      "methodName": "math.summarize",
      "pathParts": [
        "api",
        "math",
        "summarize"
      ],
      "httpPath": "/api/math/summarize",
      "codecLookupKey": "math.summarize",
      "protocolMode": "both"
    },
    {
      "methodName": "greetings.hello",
      "pathParts": [
        "api",
        "greetings",
        "hello"
      ],
      "httpPath": "/api/greetings/hello",
      "codecLookupKey": "greetings.hello",
      "protocolMode": "both"
    }
  ]
};
