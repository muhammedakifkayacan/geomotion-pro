#!/usr/bin/env node
/**
 * GeoMotion Pro MCP Server (stdio JSON-RPC 2.0, zero external dependencies)
 * Bridges AI agents (Antigravity, Claude Desktop, Cursor, etc.) directly to the
 * live GeoMotion Pro CEP Panel inside Adobe After Effects via 127.0.0.1:47321.
 */

"use strict";

var http = require("http");
var fs = require("fs");
var path = require("path");
var os = require("os");

var SERVER_NAME = "geomotion-pro";
var SERVER_VERSION = "3.0.5";
var PROTOCOL_VERSION = "2024-11-05";
var DEFAULT_PORT = parseInt(process.env.GEOMOTION_MCP_PORT || "47321", 10) || 47321;

function getBridgePort() {
    if (process.env.GEOMOTION_MCP_PORT) return DEFAULT_PORT;
    try {
        var discoveryPath = path.join(os.homedir(), ".geomotion_mcp_bridge.json");
        if (fs.existsSync(discoveryPath)) {
            var info = JSON.parse(fs.readFileSync(discoveryPath, "utf8"));
            if (info && info.port) return parseInt(info.port, 10) || DEFAULT_PORT;
        }
    } catch (e) {}
    return DEFAULT_PORT;
}

function callBridge(action, params, timeoutMs) {
    return new Promise(function (resolve, reject) {
        var port = getBridgePort();
        var body = JSON.stringify({ action: action, params: params || {} });
        var req = http.request({
            hostname: "127.0.0.1",
            port: port,
            path: "/rpc",
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Content-Length": Buffer.byteLength(body, "utf8")
            },
            timeout: timeoutMs || 65000
        }, function (res) {
            var chunks = [];
            res.on("data", function (c) { chunks.push(c); });
            res.on("end", function () {
                var raw = Buffer.concat(chunks).toString("utf8");
                try {
                    var parsed = JSON.parse(raw);
                    if (res.statusCode >= 400 || parsed.ok === false) {
                        reject(new Error(parsed.error || ("HTTP " + res.statusCode)));
                    } else {
                        resolve(parsed);
                    }
                } catch (eParse) {
                    reject(new Error("Invalid bridge JSON response: " + raw.slice(0, 200)));
                }
            });
        });

        req.on("timeout", function () {
            req.destroy(new Error("GeoMotion Pro bridge request timed out."));
        });
        req.on("error", function (err) {
            if (err && (err.code === "ECONNREFUSED" || err.code === "ECONNRESET")) {
                reject(new Error(
                    "GeoMotion Pro paneline (127.0.0.1:" + port + ") bağlanılamadı. " +
                    "Lütfen Adobe After Effects'i açıp Window > Extensions > GeoMotion Pro panelini açık tutun."
                ));
            } else {
                reject(err);
            }
        });
        req.write(body);
        req.end();
    });
}

var TOOLS = [
    {
        name: "geomotion_get_status",
        description: "Check live connection to GeoMotion Pro inside Adobe After Effects and inspect active Mapcomp, camera coordinates (lat/lon/zoom/pitch/bearing), map style, and MapTiler status.",
        inputSchema: {
            type: "object",
            properties: {},
            additionalProperties: false
        }
    },
    {
        name: "geomotion_create_mapcomp",
        description: "Create or initialize a GeoMotion Mapcomp in Adobe After Effects with specified resolution, FPS, duration, initial coordinates, and map style.",
        inputSchema: {
            type: "object",
            properties: {
                compName: { type: "string", description: "Composition name (default: Mapcomp 1)" },
                width: { type: "number", description: "Width in px (e.g. 1920, 1080, 3840)" },
                height: { type: "number", description: "Height in px (e.g. 1080, 1920, 2160)" },
                fps: { type: "number", description: "Frame rate (default: 30)" },
                duration: { type: "number", description: "Duration in seconds (default: 15)" },
                place: { type: "string", description: "Optional place name to center on (e.g. 'Türkiye', 'İstanbul')" },
                lat: { type: "number", description: "Initial latitude" },
                lon: { type: "number", description: "Initial longitude" },
                zoom: { type: "number", description: "Initial zoom level (2.8 - 18.5)" },
                pitch: { type: "number", description: "3D camera tilt angle in degrees (0 - 60)" },
                bearing: { type: "number", description: "Map bearing/rotation in degrees (-180 - 180)" },
                style: { type: "string", description: "Map tile style id (e.g. 'esri_sat', 'carto_dark', 'osm_std')" }
            }
        }
    },
    {
        name: "geomotion_set_camera",
        description: "Move or add a camera view keyframe (◆) on the active After Effects Mapcomp at a given time, resolving place names automatically if lat/lon are omitted.",
        inputSchema: {
            type: "object",
            properties: {
                place: { type: "string", description: "City, country, district, or landmark name (e.g. 'Ankara', 'Kadıköy')" },
                lat: { type: "number", description: "Target latitude (optional if place is provided)" },
                lon: { type: "number", description: "Target longitude (optional if place is provided)" },
                zoom: { type: "number", description: "Target zoom level (2.8 - 18.5)" },
                pitch: { type: "number", description: "3D tilt angle (0 - 60)" },
                bearing: { type: "number", description: "Rotation angle (-180 - 180)" },
                time: { type: "number", description: "Keyframe time in seconds (e.g. 0, 2.5, 5.0)" },
                setKeyframe: { type: "boolean", description: "Whether to create a keyframe (default: true)" },
                clearOldKeyframes: { type: "boolean", description: "Clear existing camera keyframes first (default: false)" }
            }
        }
    },
    {
        name: "geomotion_draw_route",
        description: "Draw a real OSRM car highway route, great-circle flight arc, or straight multi-stop route Shape Layer onto MAP_WORLD_ANCHOR in After Effects, with optional Trim animation, dynamic arrow tracker, and endpoint pins.",
        inputSchema: {
            type: "object",
            properties: {
                stops: {
                    type: "array",
                    items: { type: "string" },
                    description: "Ordered list of 2+ stops (place names or 'lat,lon' strings, e.g. ['Ankara', 'Bolu', 'İstanbul'])"
                },
                from: { type: "string", description: "Origin place or 'lat,lon' (used if stops not provided)" },
                to: { type: "string", description: "Destination place or 'lat,lon' (used if stops not provided)" },
                mode: { type: "string", enum: ["driving", "flight", "direct"], description: "Routing engine: 'driving' (OSRM highway), 'flight' (curved arc), 'direct' (straight line)" },
                color: { type: "string", description: "Hex stroke color (default: '#f43f5e')" },
                strokeWidth: { type: "number", description: "Stroke width in px (default: 6)" },
                duration: { type: "number", description: "Trim animation duration in seconds (default: 4.0)" },
                dashed: { type: "boolean", description: "Use dashed stroke (default: false)" },
                animateTrim: { type: "boolean", description: "Animate Trim Paths from 0% to 100% (default: true). Set false for static Shape Layer." },
                addHeadMarker: { type: "boolean", description: "Add animated arrow/circle tracker following the route (default: true)" },
                headStyle: { type: "string", enum: ["arrow", "circle"], description: "Tracker style (default: 'arrow')" },
                addPins: { type: "boolean", description: "Add origin/destination pins (default: true)" },
                cameraFollow: { type: "boolean", description: "Animate camera following the route (default: false)" }
            }
        }
    },
    {
        name: "geomotion_draw_boundary",
        description: "Download and draw a clean land-only administrative boundary Shape Layer (country, province, or district like 'Türkiye', 'İstanbul', 'Ankara', 'İzmir') in After Effects.",
        inputSchema: {
            type: "object",
            required: ["place"],
            properties: {
                place: { type: "string", description: "Country, province, or district name" },
                fillColor: { type: "string", description: "Hex fill color (default: '#38bdf8')" },
                strokeColor: { type: "string", description: "Hex stroke color (default: '#f8fafc')" },
                strokeWidth: { type: "number", description: "Stroke width in px (default: 3.5)" },
                fillOpacity: { type: "number", description: "Fill opacity 0-100 (default: 35)" },
                animateTrim: { type: "boolean", description: "Animate outline trim (default: true)" },
                animDuration: { type: "number", description: "Animation duration in seconds (default: 2.5)" },
                dashed: { type: "boolean", description: "Dashed boundary stroke (default: false)" },
                includeSea: { type: "boolean", description: "Include territorial sea polygons (default: false — clean land coastline)" }
            }
        }
    },
    {
        name: "geomotion_add_pin",
        description: "Add a dynamic 2D screen-space pin & label locked to 3D map coordinates via toComp() in After Effects.",
        inputSchema: {
            type: "object",
            properties: {
                place: { type: "string", description: "Place name to geocode (optional if lat/lon provided)" },
                lat: { type: "number", description: "Pin latitude" },
                lon: { type: "number", description: "Pin longitude" },
                title: { type: "string", description: "Pin title text" },
                subtitle: { type: "string", description: "Optional subtitle text" },
                style: { type: "string", enum: ["location", "radar", "callout", "capital", "hud"], description: "Pin template style (default: 'radar')" },
                color: { type: "string", description: "Accent hex color (default: '#38bdf8')" },
                fontSize: { type: "number", description: "Font size in pt (default: 30)" }
            }
        }
    },
    {
        name: "geomotion_finalize_map",
        description: "Stitch and import high-resolution 2304x1792 map tile atlases into the active After Effects Mapcomp (Finalize).",
        inputSchema: {
            type: "object",
            properties: {
                singleFrame: { type: "boolean", description: "True for fast 1-frame render at CTI; false for full multi-keyframe render (default: false)" },
                mapStyle: { type: "string", description: "Optional map style id to switch to before finalizing (e.g. 'esri_sat', 'carto_dark')" }
            }
        }
    },
    {
        name: "geomotion_apply_style_recipe",
        description: "Apply a 1-click visual map + vector style recipe ('vox_doc', 'neon_glow', 'vintage_paper', 'breaking_news').",
        inputSchema: {
            type: "object",
            required: ["recipe"],
            properties: {
                recipe: { type: "string", enum: ["vox_doc", "neon_glow", "vintage_paper", "breaking_news"], description: "Preset visual recipe id" }
            }
        }
    },
    {
        name: "geomotion_resize_mapcomp",
        description: "Resize or re-format the active After Effects Mapcomp (e.g. 16:9 -> 9:16 Reels or 4K) while keeping camera, tiles, boundaries, pins, and locators aligned.",
        inputSchema: {
            type: "object",
            required: ["width", "height"],
            properties: {
                width: { type: "number", description: "New composition width in px" },
                height: { type: "number", description: "New composition height in px" },
                duration: { type: "number", description: "Optional new duration in seconds" },
                recenterRig: { type: "boolean", description: "Recenter all map layers and pins (default: true)" }
            }
        }
    },
    {
        name: "geomotion_run_copilot",
        description: "Execute a natural-language Turkish or English GeoCopilot command or multi-scene storyboard directly in GeoMotion Pro.",
        inputSchema: {
            type: "object",
            required: ["prompt"],
            properties: {
                prompt: { type: "string", description: "Natural language geographic animation command or storyboard" }
            }
        }
    },
    {
        name: "geomotion_undo",
        description: "Undo the last GeoMotion action in Adobe After Effects.",
        inputSchema: {
            type: "object",
            properties: {},
            additionalProperties: false
        }
    }
];

function sendMessage(msg) {
    process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
    sendMessage({ jsonrpc: "2.0", id: id, result: result });
}

function sendError(id, code, message) {
    sendMessage({ jsonrpc: "2.0", id: id, error: { code: code, message: String(message || "Unknown error") } });
}

async function handleRequest(msg) {
    if (!msg || typeof msg !== "object") return;
    var id = msg.id;
    var method = msg.method;
    var params = msg.params || {};

    // Notifications have no id and expect no response
    if (id === undefined || id === null) {
        return;
    }

    try {
        if (method === "initialize") {
            sendResult(id, {
                protocolVersion: PROTOCOL_VERSION,
                capabilities: { tools: {} },
                serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
            });
            return;
        }

        if (method === "ping") {
            sendResult(id, {});
            return;
        }

        if (method === "tools/list") {
            sendResult(id, { tools: TOOLS });
            return;
        }

        if (method === "tools/call") {
            var toolName = params.name;
            var toolArgs = params.arguments || {};
            var known = TOOLS.some(function (t) { return t.name === toolName; });
            if (!known) {
                sendResult(id, {
                    content: [{ type: "text", text: "Unknown tool: " + toolName }],
                    isError: true
                });
                return;
            }
            try {
                var rpcAction = toolName.replace(/^geomotion_/, "");
                var bridgeRes = await callBridge(rpcAction, toolArgs);
                sendResult(id, {
                    content: [{ type: "text", text: JSON.stringify(bridgeRes, null, 2) }],
                    isError: false
                });
            } catch (bridgeErr) {
                sendResult(id, {
                    content: [{ type: "text", text: "GeoMotion Bridge Error: " + bridgeErr.message }],
                    isError: true
                });
            }
            return;
        }

        sendError(id, -32601, "Method not found: " + method);
    } catch (err) {
        sendError(id, -32603, err && err.message ? err.message : String(err));
    }
}

var stdinBuf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", function (chunk) {
    stdinBuf += chunk;
    while (true) {
        var nlIdx = stdinBuf.indexOf("\n");
        if (nlIdx === -1) break;
        var line = stdinBuf.slice(0, nlIdx).trim();
        stdinBuf = stdinBuf.slice(nlIdx + 1);
        if (!line) continue;
        // Skip optional Content-Length header lines if a client uses LSP framing
        if (/^Content-Length:/i.test(line)) continue;
        try {
            var msg = JSON.parse(line);
            handleRequest(msg);
        } catch (e) {
            process.stderr.write("[geomotion-mcp] JSON parse error: " + e.message + "\n");
        }
    }
});

process.stdin.on("end", function () {
    process.exit(0);
});
