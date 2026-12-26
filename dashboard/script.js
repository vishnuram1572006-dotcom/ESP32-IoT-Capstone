
// ======================================
// ESP32 IoT Monitoring Dashboard
// ======================================

// MQTT Configuration
const MQTT_BROKER = "wss://broker.hivemq.com:8884/mqtt";
const MQTT_TOPIC = "iot-level3/vishnu/light";

// Dashboard Elements
const lightValue = document.getElementById("lightValue");
const mqttStatus = document.getElementById("mqttStatus");
const deviceStatus = document.getElementById("deviceStatus");

// Device timeout
const DEVICE_TIMEOUT = 20000;
let lastMessageTime = 0;

// Chart Configuration
const chartContext = document
    .getElementById("lightChart")
    .getContext("2d");

const lightChart = new Chart(chartContext, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Light Intensity",
            data: [],
            borderColor: "#38bdf8",
            backgroundColor: "rgba(56,189,248,0.12)",
            borderWidth: 2,
            tension: 0.3,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
            y: {
                min: 0,
                max: 4095,
                ticks: { color: "#94a3b8" },
                grid: { color: "#29384d" }
            },
            x: {
                ticks: { color: "#94a3b8" },
                grid: { color: "#29384d" }
            }
        },
        plugins: {
            legend: {
                labels: { color: "#e5e7eb" }
            }
        }
    }
});

// Update MQTT status
function setMQTTStatus(online) {
    mqttStatus.textContent = online ? "Connected" : "Disconnected";
    mqttStatus.className = online ? "status-online" : "status-offline";
}

// Update device status
function setDeviceStatus(online) {
    deviceStatus.textContent = online ? "Online" : "Offline";
    deviceStatus.className = online ? "status-online" : "status-offline";
}

// Add sensor reading to chart
function updateChart(value) {
    const time = new Date().toLocaleTimeString();

    lightChart.data.labels.push(time);
    lightChart.data.datasets[0].data.push(value);

    // Keep only latest 20 readings
    if (lightChart.data.labels.length > 20) {
        lightChart.data.labels.shift();
        lightChart.data.datasets[0].data.shift();
    }

    lightChart.update();
}

// Connect to HiveMQ
const client = mqtt.connect(MQTT_BROKER, {
    clientId: "dashboard_" + Math.random().toString(16).slice(2),
    clean: true,
    connectTimeout: 10000,
    reconnectPeriod: 3000
});

// Connection successful
client.on("connect", function () {
    console.log("Connected to HiveMQ!");
    setMQTTStatus(true);

    client.subscribe(MQTT_TOPIC, function (error) {
        if (error) {
            console.error("Subscription failed:", error);
        } else {
            console.log("Subscribed to:", MQTT_TOPIC);
        }
    });
});

// Receive MQTT messages
client.on("message", function (topic, message) {
    try {
        const data = JSON.parse(message.toString());

        if (
            !Number.isInteger(data.light) ||
            data.light < 0 ||
            data.light > 4095 ||
            !Number.isSafeInteger(data.sequence)
        ) {
            throw new Error("Invalid sensor payload");
        }

        console.log("Received:", data);

        lightValue.textContent = data.light;

        lastMessageTime = Date.now();
        setDeviceStatus(true);

        updateChart(data.light);

    } catch (error) {
        console.error("Invalid MQTT message:", error);
    }
});

// Connection lost
client.on("offline", function () {
    console.log("MQTT client offline");
    setMQTTStatus(false);
});

client.on("reconnect", function () {
    console.log("Reconnecting to MQTT...");
    setMQTTStatus(false);
});

client.on("close", function () {
    setMQTTStatus(false);
});

client.on("error", function (error) {
    console.error("MQTT error:", error);
    setMQTTStatus(false);
});

// Check device availability
setInterval(function () {
    const deviceOnline =
        lastMessageTime !== 0 &&
        Date.now() - lastMessageTime < DEVICE_TIMEOUT;

    setDeviceStatus(deviceOnline);
}, 1000);

setMQTTStatus(false);
setDeviceStatus(false);

