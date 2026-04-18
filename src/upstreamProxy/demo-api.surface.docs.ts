// AUTO-GENERATED FILE. DO NOT EDIT.

export const docsJson = {
  "openapi": "3.1.0",
  "info": {
    "title": "DemoApi API",
    "version": "1.0.0"
  },
  "tags": [
    {
      "name": "coverage"
    },
    {
      "name": "greetings"
    },
    {
      "name": "math"
    }
  ],
  "paths": {
    "/api/coverage/roundTrip": {
      "post": {
        "operationId": "coverage.roundTrip",
        "tags": [
          "coverage"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "input": {
                    "type": "object",
                    "properties": {
                      "bigCounter": {
                        "type": "string",
                        "title": "bigint"
                      },
                      "anything": {},
                      "nothing": {
                        "nullable": true
                      },
                      "explicitlyUndefined": {},
                      "maybeLabel": {
                        "type": "string"
                      },
                      "createdAt": {
                        "type": "string",
                        "title": "Date"
                      },
                      "keyedTotals": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "key": {
                              "type": "number"
                            },
                            "value": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "key",
                            "value"
                          ]
                        }
                      },
                      "scoreboard": {},
                      "enabledStates": {
                        "type": "array",
                        "items": {
                          "anyOf": [
                            {
                              "enum": [
                                "standard"
                              ],
                              "type": "string"
                            },
                            {
                              "enum": [
                                "express"
                              ],
                              "type": "string"
                            }
                          ]
                        }
                      },
                      "pair": {
                        "type": "array",
                        "items": {
                          "anyOf": [
                            {
                              "type": "string"
                            },
                            {
                              "type": "number"
                            }
                          ]
                        }
                      },
                      "mixedList": {
                        "type": "array",
                        "items": {
                          "anyOf": [
                            {
                              "nullable": true
                            },
                            {
                              "type": "string"
                            },
                            {
                              "type": "number"
                            }
                          ]
                        }
                      },
                      "status": {
                        "anyOf": [
                          {
                            "enum": [
                              "standard"
                            ],
                            "type": "string"
                          },
                          {
                            "enum": [
                              "express"
                            ],
                            "type": "string"
                          }
                        ]
                      },
                      "luckyNumber": {
                        "enum": [
                          7
                        ],
                        "type": "number"
                      },
                      "pet": {
                        "anyOf": [
                          {
                            "type": "object",
                            "properties": {
                              "kind": {
                                "enum": [
                                  "cat"
                                ],
                                "type": "string"
                              },
                              "livesLeft": {
                                "type": "number"
                              }
                            },
                            "required": [
                              "kind",
                              "livesLeft"
                            ]
                          },
                          {
                            "type": "object",
                            "properties": {
                              "kind": {
                                "enum": [
                                  "dog"
                                ],
                                "type": "string"
                              },
                              "favoriteToy": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "kind",
                              "favoriteToy"
                            ]
                          }
                        ]
                      },
                      "typedArrays": {
                        "type": "object",
                        "properties": {
                          "int8": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Int8Array"
                          },
                          "uint8": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Uint8Array"
                          },
                          "uint8Clamped": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Uint8ClampedArray"
                          },
                          "int16": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Int16Array"
                          },
                          "uint16": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Uint16Array"
                          },
                          "int32": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Int32Array"
                          },
                          "uint32": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Uint32Array"
                          },
                          "float32": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Float32Array"
                          },
                          "float64": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "Float64Array"
                          },
                          "bigInt64": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "BigInt64Array"
                          },
                          "bigUint64": {
                            "type": "array",
                            "items": {
                              "type": "number"
                            },
                            "title": "BigUint64Array"
                          }
                        },
                        "required": [
                          "int8",
                          "uint8",
                          "uint8Clamped",
                          "int16",
                          "uint16",
                          "int32",
                          "uint32",
                          "float32",
                          "float64",
                          "bigInt64",
                          "bigUint64"
                        ]
                      }
                    },
                    "required": [
                      "bigCounter",
                      "anything",
                      "nothing",
                      "createdAt",
                      "keyedTotals",
                      "scoreboard",
                      "enabledStates",
                      "pair",
                      "mixedList",
                      "status",
                      "luckyNumber",
                      "pet",
                      "typedArrays"
                    ]
                  }
                },
                "required": [
                  "input"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of coverage.roundTrip.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "bigCounter": {
                      "type": "string",
                      "title": "bigint"
                    },
                    "anything": {},
                    "nothing": {
                      "nullable": true
                    },
                    "explicitlyUndefined": {},
                    "maybeLabel": {
                      "type": "string"
                    },
                    "createdAt": {
                      "type": "string",
                      "title": "Date"
                    },
                    "keyedTotals": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "key": {
                            "type": "number"
                          },
                          "value": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "key",
                          "value"
                        ]
                      }
                    },
                    "scoreboard": {},
                    "enabledStates": {
                      "type": "array",
                      "items": {
                        "anyOf": [
                          {
                            "enum": [
                              "standard"
                            ],
                            "type": "string"
                          },
                          {
                            "enum": [
                              "express"
                            ],
                            "type": "string"
                          }
                        ]
                      }
                    },
                    "pair": {
                      "type": "array",
                      "items": {
                        "anyOf": [
                          {
                            "type": "string"
                          },
                          {
                            "type": "number"
                          }
                        ]
                      }
                    },
                    "mixedList": {
                      "type": "array",
                      "items": {
                        "anyOf": [
                          {
                            "nullable": true
                          },
                          {
                            "type": "string"
                          },
                          {
                            "type": "number"
                          }
                        ]
                      }
                    },
                    "status": {
                      "anyOf": [
                        {
                          "enum": [
                            "standard"
                          ],
                          "type": "string"
                        },
                        {
                          "enum": [
                            "express"
                          ],
                          "type": "string"
                        }
                      ]
                    },
                    "luckyNumber": {
                      "enum": [
                        7
                      ],
                      "type": "number"
                    },
                    "pet": {
                      "anyOf": [
                        {
                          "type": "object",
                          "properties": {
                            "kind": {
                              "enum": [
                                "cat"
                              ],
                              "type": "string"
                            },
                            "livesLeft": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "kind",
                            "livesLeft"
                          ]
                        },
                        {
                          "type": "object",
                          "properties": {
                            "kind": {
                              "enum": [
                                "dog"
                              ],
                              "type": "string"
                            },
                            "favoriteToy": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "kind",
                            "favoriteToy"
                          ]
                        }
                      ]
                    },
                    "typedArrays": {
                      "type": "object",
                      "properties": {
                        "int8": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Int8Array"
                        },
                        "uint8": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Uint8Array"
                        },
                        "uint8Clamped": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Uint8ClampedArray"
                        },
                        "int16": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Int16Array"
                        },
                        "uint16": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Uint16Array"
                        },
                        "int32": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Int32Array"
                        },
                        "uint32": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Uint32Array"
                        },
                        "float32": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Float32Array"
                        },
                        "float64": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "Float64Array"
                        },
                        "bigInt64": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "BigInt64Array"
                        },
                        "bigUint64": {
                          "type": "array",
                          "items": {
                            "type": "number"
                          },
                          "title": "BigUint64Array"
                        }
                      },
                      "required": [
                        "int8",
                        "uint8",
                        "uint8Clamped",
                        "int16",
                        "uint16",
                        "int32",
                        "uint32",
                        "float32",
                        "float64",
                        "bigInt64",
                        "bigUint64"
                      ]
                    }
                  },
                  "required": [
                    "bigCounter",
                    "anything",
                    "nothing",
                    "createdAt",
                    "keyedTotals",
                    "scoreboard",
                    "enabledStates",
                    "pair",
                    "mixedList",
                    "status",
                    "luckyNumber",
                    "pet",
                    "typedArrays"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/api/greetings/hello": {
      "post": {
        "operationId": "greetings.hello",
        "tags": [
          "greetings"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "name": {
                    "type": "string"
                  },
                  "excited": {
                    "anyOf": [
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  }
                },
                "required": [
                  "name"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of greetings.hello.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "message": {
                      "type": "string"
                    },
                    "createdAtIso": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "message",
                    "createdAtIso"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/api/math/add": {
      "post": {
        "operationId": "math.add",
        "tags": [
          "math"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "left": {
                    "type": "number"
                  },
                  "right": {
                    "type": "number"
                  }
                },
                "required": [
                  "left",
                  "right"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of math.add.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "number"
                }
              }
            }
          }
        }
      }
    },
    "/api/math/summarize": {
      "post": {
        "operationId": "math.summarize",
        "tags": [
          "math"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "values": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    }
                  }
                },
                "required": [
                  "values"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of math.summarize.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "total": {
                      "type": "number"
                    },
                    "terms": {
                      "type": "array",
                      "items": {
                        "type": "number"
                      }
                    }
                  },
                  "required": [
                    "total",
                    "terms"
                  ]
                }
              }
            }
          }
        }
      }
    }
  }
};

export const docsHtml = "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>DemoApi API</title>\n    <style>\n      * { box-sizing: border-box; }\n      html, body { margin: 0; width: 100%; min-height: 100%; }\n      #scalar-root { min-height: 100vh; }\n    </style>\n    <script src=\"https://cdn.jsdelivr.net/npm/@scalar/api-reference\"></script>\n  </head>\n  <body>\n    <div id=\"scalar-root\"></div>\n    <script>\n      Scalar.createApiReference('#scalar-root', {\n        theme: 'default',\n        darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,\n        layout: 'modern',\n        showSidebar: true,\n        hideModels: true,\n        documentDownloadType: 'both',\n        hideTestRequestButton: true,\n        hideClientButton: true,\n        hiddenClients: true,\n        showOperationId: false,\n        showDeveloperTools: 'never',\n        metaData: { title: \"DemoApi API\" },\n        customCss: \"\\n\\t\\t.scalar-app .introduction-section h1,\\n\\t\\t.scalar-app .introduction-section p,\\n\\t\\t.scalar-app .introduction-section .badge,\\n\\t\\t.scalar-app .introduction-section .servers,\\n\\t\\t.scalar-app .introduction-section [data-testid=\\\"document-version\\\"] {\\n\\t\\t\\tdisplay: none !important;\\n\\t\\t}\\n\\n\\t\\t.scalar-app .references-header {\\n\\t\\t\\tdisplay: none !important;\\n\\t\\t}\\n\\n\\t\\t.scalar-app {\\n\\t\\t\\tmin-height: 100vh;\\n\\t\\t}\\n\\t\",\n        content: {\"openapi\":\"3.1.0\",\"info\":{\"title\":\"DemoApi API\",\"version\":\"1.0.0\"},\"tags\":[{\"name\":\"coverage\"},{\"name\":\"greetings\"},{\"name\":\"math\"}],\"paths\":{\"/api/coverage/roundTrip\":{\"post\":{\"operationId\":\"coverage.roundTrip\",\"tags\":[\"coverage\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"input\":{\"type\":\"object\",\"properties\":{\"bigCounter\":{\"type\":\"string\",\"title\":\"bigint\"},\"anything\":{},\"nothing\":{\"nullable\":true},\"explicitlyUndefined\":{},\"maybeLabel\":{\"type\":\"string\"},\"createdAt\":{\"type\":\"string\",\"title\":\"Date\"},\"keyedTotals\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"key\":{\"type\":\"number\"},\"value\":{\"type\":\"string\"}},\"required\":[\"key\",\"value\"]}},\"scoreboard\":{},\"enabledStates\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"enum\":[\"standard\"],\"type\":\"string\"},{\"enum\":[\"express\"],\"type\":\"string\"}]}},\"pair\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"number\"}]}},\"mixedList\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"nullable\":true},{\"type\":\"string\"},{\"type\":\"number\"}]}},\"status\":{\"anyOf\":[{\"enum\":[\"standard\"],\"type\":\"string\"},{\"enum\":[\"express\"],\"type\":\"string\"}]},\"luckyNumber\":{\"enum\":[7],\"type\":\"number\"},\"pet\":{\"anyOf\":[{\"type\":\"object\",\"properties\":{\"kind\":{\"enum\":[\"cat\"],\"type\":\"string\"},\"livesLeft\":{\"type\":\"number\"}},\"required\":[\"kind\",\"livesLeft\"]},{\"type\":\"object\",\"properties\":{\"kind\":{\"enum\":[\"dog\"],\"type\":\"string\"},\"favoriteToy\":{\"type\":\"string\"}},\"required\":[\"kind\",\"favoriteToy\"]}]},\"typedArrays\":{\"type\":\"object\",\"properties\":{\"int8\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int8Array\"},\"uint8\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint8Array\"},\"uint8Clamped\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint8ClampedArray\"},\"int16\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int16Array\"},\"uint16\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint16Array\"},\"int32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int32Array\"},\"uint32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint32Array\"},\"float32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Float32Array\"},\"float64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Float64Array\"},\"bigInt64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"BigInt64Array\"},\"bigUint64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"BigUint64Array\"}},\"required\":[\"int8\",\"uint8\",\"uint8Clamped\",\"int16\",\"uint16\",\"int32\",\"uint32\",\"float32\",\"float64\",\"bigInt64\",\"bigUint64\"]}},\"required\":[\"bigCounter\",\"anything\",\"nothing\",\"createdAt\",\"keyedTotals\",\"scoreboard\",\"enabledStates\",\"pair\",\"mixedList\",\"status\",\"luckyNumber\",\"pet\",\"typedArrays\"]}},\"required\":[\"input\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of coverage.roundTrip.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"bigCounter\":{\"type\":\"string\",\"title\":\"bigint\"},\"anything\":{},\"nothing\":{\"nullable\":true},\"explicitlyUndefined\":{},\"maybeLabel\":{\"type\":\"string\"},\"createdAt\":{\"type\":\"string\",\"title\":\"Date\"},\"keyedTotals\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"key\":{\"type\":\"number\"},\"value\":{\"type\":\"string\"}},\"required\":[\"key\",\"value\"]}},\"scoreboard\":{},\"enabledStates\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"enum\":[\"standard\"],\"type\":\"string\"},{\"enum\":[\"express\"],\"type\":\"string\"}]}},\"pair\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"number\"}]}},\"mixedList\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"nullable\":true},{\"type\":\"string\"},{\"type\":\"number\"}]}},\"status\":{\"anyOf\":[{\"enum\":[\"standard\"],\"type\":\"string\"},{\"enum\":[\"express\"],\"type\":\"string\"}]},\"luckyNumber\":{\"enum\":[7],\"type\":\"number\"},\"pet\":{\"anyOf\":[{\"type\":\"object\",\"properties\":{\"kind\":{\"enum\":[\"cat\"],\"type\":\"string\"},\"livesLeft\":{\"type\":\"number\"}},\"required\":[\"kind\",\"livesLeft\"]},{\"type\":\"object\",\"properties\":{\"kind\":{\"enum\":[\"dog\"],\"type\":\"string\"},\"favoriteToy\":{\"type\":\"string\"}},\"required\":[\"kind\",\"favoriteToy\"]}]},\"typedArrays\":{\"type\":\"object\",\"properties\":{\"int8\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int8Array\"},\"uint8\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint8Array\"},\"uint8Clamped\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint8ClampedArray\"},\"int16\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int16Array\"},\"uint16\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint16Array\"},\"int32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Int32Array\"},\"uint32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Uint32Array\"},\"float32\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Float32Array\"},\"float64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"Float64Array\"},\"bigInt64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"BigInt64Array\"},\"bigUint64\":{\"type\":\"array\",\"items\":{\"type\":\"number\"},\"title\":\"BigUint64Array\"}},\"required\":[\"int8\",\"uint8\",\"uint8Clamped\",\"int16\",\"uint16\",\"int32\",\"uint32\",\"float32\",\"float64\",\"bigInt64\",\"bigUint64\"]}},\"required\":[\"bigCounter\",\"anything\",\"nothing\",\"createdAt\",\"keyedTotals\",\"scoreboard\",\"enabledStates\",\"pair\",\"mixedList\",\"status\",\"luckyNumber\",\"pet\",\"typedArrays\"]}}}}}}},\"/api/greetings/hello\":{\"post\":{\"operationId\":\"greetings.hello\",\"tags\":[\"greetings\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"excited\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"name\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of greetings.hello.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"message\":{\"type\":\"string\"},\"createdAtIso\":{\"type\":\"string\"}},\"required\":[\"message\",\"createdAtIso\"]}}}}}}},\"/api/math/add\":{\"post\":{\"operationId\":\"math.add\",\"tags\":[\"math\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"left\":{\"type\":\"number\"},\"right\":{\"type\":\"number\"}},\"required\":[\"left\",\"right\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of math.add.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"number\"}}}}}}},\"/api/math/summarize\":{\"post\":{\"operationId\":\"math.summarize\",\"tags\":[\"math\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"values\":{\"type\":\"array\",\"items\":{\"type\":\"number\"}}},\"required\":[\"values\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of math.summarize.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"total\":{\"type\":\"number\"},\"terms\":{\"type\":\"array\",\"items\":{\"type\":\"number\"}}},\"required\":[\"total\",\"terms\"]}}}}}}}}},\n      });\n\n      queueMicrotask(() => {\n        const buttons = document.querySelectorAll('.download-container .download-button span');\n        if (buttons.length >= 2) {\n          buttons[0].textContent = 'Download OpenAPI JSON';\n          buttons[1].textContent = 'Download OpenAPI YAML';\n        }\n      });\n    </script>\n  </body>\n</html>";

export const docsMethods = new Map([
  [
    "coverage.roundTrip",
    {
      "methodName": "coverage.roundTrip",
      "httpPath": "/api/coverage/roundTrip",
      "requestSchema": {
        "type": "object",
        "properties": {
          "input": {
            "type": "object",
            "properties": {
              "bigCounter": {
                "type": "string",
                "title": "bigint"
              },
              "anything": {},
              "nothing": {
                "nullable": true
              },
              "explicitlyUndefined": {},
              "maybeLabel": {
                "type": "string"
              },
              "createdAt": {
                "type": "string",
                "title": "Date"
              },
              "keyedTotals": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "key": {
                      "type": "number"
                    },
                    "value": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "key",
                    "value"
                  ]
                }
              },
              "scoreboard": {},
              "enabledStates": {
                "type": "array",
                "items": {
                  "anyOf": [
                    {
                      "enum": [
                        "standard"
                      ],
                      "type": "string"
                    },
                    {
                      "enum": [
                        "express"
                      ],
                      "type": "string"
                    }
                  ]
                }
              },
              "pair": {
                "type": "array",
                "items": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "number"
                    }
                  ]
                }
              },
              "mixedList": {
                "type": "array",
                "items": {
                  "anyOf": [
                    {
                      "nullable": true
                    },
                    {
                      "type": "string"
                    },
                    {
                      "type": "number"
                    }
                  ]
                }
              },
              "status": {
                "anyOf": [
                  {
                    "enum": [
                      "standard"
                    ],
                    "type": "string"
                  },
                  {
                    "enum": [
                      "express"
                    ],
                    "type": "string"
                  }
                ]
              },
              "luckyNumber": {
                "enum": [
                  7
                ],
                "type": "number"
              },
              "pet": {
                "anyOf": [
                  {
                    "type": "object",
                    "properties": {
                      "kind": {
                        "enum": [
                          "cat"
                        ],
                        "type": "string"
                      },
                      "livesLeft": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "kind",
                      "livesLeft"
                    ]
                  },
                  {
                    "type": "object",
                    "properties": {
                      "kind": {
                        "enum": [
                          "dog"
                        ],
                        "type": "string"
                      },
                      "favoriteToy": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "kind",
                      "favoriteToy"
                    ]
                  }
                ]
              },
              "typedArrays": {
                "type": "object",
                "properties": {
                  "int8": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Int8Array"
                  },
                  "uint8": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Uint8Array"
                  },
                  "uint8Clamped": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Uint8ClampedArray"
                  },
                  "int16": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Int16Array"
                  },
                  "uint16": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Uint16Array"
                  },
                  "int32": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Int32Array"
                  },
                  "uint32": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Uint32Array"
                  },
                  "float32": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Float32Array"
                  },
                  "float64": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "Float64Array"
                  },
                  "bigInt64": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "BigInt64Array"
                  },
                  "bigUint64": {
                    "type": "array",
                    "items": {
                      "type": "number"
                    },
                    "title": "BigUint64Array"
                  }
                },
                "required": [
                  "int8",
                  "uint8",
                  "uint8Clamped",
                  "int16",
                  "uint16",
                  "int32",
                  "uint32",
                  "float32",
                  "float64",
                  "bigInt64",
                  "bigUint64"
                ]
              }
            },
            "required": [
              "bigCounter",
              "anything",
              "nothing",
              "createdAt",
              "keyedTotals",
              "scoreboard",
              "enabledStates",
              "pair",
              "mixedList",
              "status",
              "luckyNumber",
              "pet",
              "typedArrays"
            ]
          }
        },
        "required": [
          "input"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "bigCounter": {
            "type": "string",
            "title": "bigint"
          },
          "anything": {},
          "nothing": {
            "nullable": true
          },
          "explicitlyUndefined": {},
          "maybeLabel": {
            "type": "string"
          },
          "createdAt": {
            "type": "string",
            "title": "Date"
          },
          "keyedTotals": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "key": {
                  "type": "number"
                },
                "value": {
                  "type": "string"
                }
              },
              "required": [
                "key",
                "value"
              ]
            }
          },
          "scoreboard": {},
          "enabledStates": {
            "type": "array",
            "items": {
              "anyOf": [
                {
                  "enum": [
                    "standard"
                  ],
                  "type": "string"
                },
                {
                  "enum": [
                    "express"
                  ],
                  "type": "string"
                }
              ]
            }
          },
          "pair": {
            "type": "array",
            "items": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "number"
                }
              ]
            }
          },
          "mixedList": {
            "type": "array",
            "items": {
              "anyOf": [
                {
                  "nullable": true
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                }
              ]
            }
          },
          "status": {
            "anyOf": [
              {
                "enum": [
                  "standard"
                ],
                "type": "string"
              },
              {
                "enum": [
                  "express"
                ],
                "type": "string"
              }
            ]
          },
          "luckyNumber": {
            "enum": [
              7
            ],
            "type": "number"
          },
          "pet": {
            "anyOf": [
              {
                "type": "object",
                "properties": {
                  "kind": {
                    "enum": [
                      "cat"
                    ],
                    "type": "string"
                  },
                  "livesLeft": {
                    "type": "number"
                  }
                },
                "required": [
                  "kind",
                  "livesLeft"
                ]
              },
              {
                "type": "object",
                "properties": {
                  "kind": {
                    "enum": [
                      "dog"
                    ],
                    "type": "string"
                  },
                  "favoriteToy": {
                    "type": "string"
                  }
                },
                "required": [
                  "kind",
                  "favoriteToy"
                ]
              }
            ]
          },
          "typedArrays": {
            "type": "object",
            "properties": {
              "int8": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Int8Array"
              },
              "uint8": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Uint8Array"
              },
              "uint8Clamped": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Uint8ClampedArray"
              },
              "int16": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Int16Array"
              },
              "uint16": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Uint16Array"
              },
              "int32": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Int32Array"
              },
              "uint32": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Uint32Array"
              },
              "float32": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Float32Array"
              },
              "float64": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "Float64Array"
              },
              "bigInt64": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "BigInt64Array"
              },
              "bigUint64": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "title": "BigUint64Array"
              }
            },
            "required": [
              "int8",
              "uint8",
              "uint8Clamped",
              "int16",
              "uint16",
              "int32",
              "uint32",
              "float32",
              "float64",
              "bigInt64",
              "bigUint64"
            ]
          }
        },
        "required": [
          "bigCounter",
          "anything",
          "nothing",
          "createdAt",
          "keyedTotals",
          "scoreboard",
          "enabledStates",
          "pair",
          "mixedList",
          "status",
          "luckyNumber",
          "pet",
          "typedArrays"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "greetings.hello",
    {
      "methodName": "greetings.hello",
      "httpPath": "/api/greetings/hello",
      "requestSchema": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "excited": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        },
        "required": [
          "name"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "message": {
            "type": "string"
          },
          "createdAtIso": {
            "type": "string"
          }
        },
        "required": [
          "message",
          "createdAtIso"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "math.add",
    {
      "methodName": "math.add",
      "httpPath": "/api/math/add",
      "requestSchema": {
        "type": "object",
        "properties": {
          "left": {
            "type": "number"
          },
          "right": {
            "type": "number"
          }
        },
        "required": [
          "left",
          "right"
        ]
      },
      "responseSchema": {
        "type": "number"
      },
      "requestRequired": true
    }
  ],
  [
    "math.summarize",
    {
      "methodName": "math.summarize",
      "httpPath": "/api/math/summarize",
      "requestSchema": {
        "type": "object",
        "properties": {
          "values": {
            "type": "array",
            "items": {
              "type": "number"
            }
          }
        },
        "required": [
          "values"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "total": {
            "type": "number"
          },
          "terms": {
            "type": "array",
            "items": {
              "type": "number"
            }
          }
        },
        "required": [
          "total",
          "terms"
        ]
      },
      "requestRequired": true
    }
  ]
]);
