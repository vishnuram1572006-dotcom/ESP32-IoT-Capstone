# ESP32 IoT Capstone – Real-Time Light Monitoring System

![Project](https://img.shields.io/badge/Project-IoT%20Capstone-blue)
![Platform](https://img.shields.io/badge/Platform-ESP32-orange)
![Communication](https://img.shields.io/badge/Protocol-MQTT-green)
![Dashboard](https://img.shields.io/badge/Dashboard-Web%20Based-purple)
![Simulation](https://img.shields.io/badge/Simulation-Wokwi-lightgrey)

An end-to-end IoT monitoring system that collects environmental light intensity using an ESP32 and an LDR sensor, transmits sensor data through MQTT, and displays real-time readings on a web-based dashboard.

The system includes Wi-Fi connectivity, MQTT communication, automatic reconnection, offline data buffering, and real-time data visualization.

## 1. Project Overview

This project demonstrates the complete IoT communication chain, from a physical sensor interface to a user-readable web dashboard.

The ESP32 periodically measures light intensity using an LDR sensor. Sensor readings are transmitted to a HiveMQ MQTT broker over Wi-Fi. A web dashboard subscribes to the MQTT topic through a secure WebSocket connection and displays incoming readings with a live chart.

When network connectivity is interrupted, the ESP32 continues collecting sensor readings and temporarily stores them in an onboard RAM buffer. Once connectivity is restored, the stored readings are published to the MQTT broker.

### Main Objectives

- Develop an ESP32-based sensor monitoring device.
- Establish wireless communication using Wi-Fi.
- Implement MQTT-based data transmission.
- Develop a browser-based real-time monitoring dashboard.
- Handle network interruptions through reconnection and offline buffering.
- Consider power consumption, reliability, and credential management.

## 2. System Architecture

The system consists of three main layers.

### A. Device Layer

The ESP32 acts as the main controller.

- Reads light intensity using an LDR sensor.
- Controls an LED based on the measured light level.
- Collects sensor readings periodically.
- Stores readings locally when network connectivity is unavailable.
- Attempts automatic Wi-Fi and MQTT reconnection.

### B. Communication Layer

MQTT is used as the messaging protocol.

- ESP32 connects to Wi-Fi.
- Sensor readings are published to the HiveMQ MQTT broker.
- The broker distributes messages to subscribed clients.
- The dashboard receives data using MQTT over WebSocket.

### C. Application Layer

A web-based dashboard displays the received sensor data.

- Live light intensity readings.
- MQTT broker connection status.
- Device online/offline status based on recent messages.
- Historical sensor readings using a real-time chart.

### Architecture Diagram

```text
             DEVICE LAYER
       +----------------------+
       |       ESP32          |
       |                      |
       |   LDR Light Sensor   |
       |   LED Indicator      |
       |   Pushbutton         |
       |                      |
       |   Sensor Processing  |
       |   RAM Data Buffer    |
       +----------+-----------+
                  |
                  | Wi-Fi
                  |
                  v
          COMMUNICATION LAYER
       +----------------------+
       |    MQTT Client       |
       |                      |
       |   HiveMQ Broker      |
       |   broker.hivemq.com  |
       +----------+-----------+
                  |
                  | MQTT over
                  | WebSocket
                  |
                  v
          APPLICATION LAYER
       +----------------------+
       |    Web Dashboard     |
       |                      |
       |   HTML               |
       |   CSS                |
       |   JavaScript         |
       |   MQTT.js            |
       |   Chart.js           |
       |                      |
       |   Live Sensor Data   |
       |   Status Monitoring  |
       |   Data Visualization |
       +----------------------+
```

## 3. Hardware Requirements

| Component | Quantity | Purpose |
|---|---:|---|
| ESP32 DevKit V1 | 1 | Main microcontroller |
| LDR / Photoresistor Module | 1 | Light intensity measurement |
| LED | 1 | Light-level indication |
| 220Ω Resistor | 1 | LED current limiting |
| Pushbutton | 1 | Network interruption simulation |
| Jumper Wires | As required | Circuit connections |

The project is initially implemented and tested using the Wokwi ESP32 simulator.

## 4. Circuit Connections

| ESP32 Pin | Component | Connection |
|---|---|---|
| 3V3 | LDR Module | VCC |
| GND | LDR Module | GND |
| GPIO34 | LDR Module | AO |
| GPIO2 | LED | Through 220Ω resistor to LED anode |
| GND | LED | LED cathode |
| GPIO4 | Pushbutton | One terminal |
| GND | Pushbutton | Other terminal |

The pushbutton is configured using the ESP32 internal pull-up resistor.

## 5. Software and Technologies

| Technology | Application |
|---|---|
| Arduino C++ | ESP32 firmware |
| ESP32 | Embedded controller |
| Wi-Fi | Wireless connectivity |
| MQTT | Sensor data communication |
| HiveMQ | MQTT broker |
| HTML5 | Dashboard structure |
| CSS3 | Dashboard styling |
| JavaScript | Dashboard functionality |
| MQTT.js | Browser MQTT communication |
| Chart.js | Real-time graph visualization |
| Wokwi | Hardware simulation |
| GitHub | Version control and project hosting |

## 6. Working Principle

The system operates through the following process:

1. The ESP32 initializes the sensor, LED, Wi-Fi and MQTT client.
2. The LDR measures the surrounding light intensity.
3. The ESP32 reads the sensor value at regular two-second intervals.
4. Each reading is assigned a sequence number.
5. The sensor reading is stored in a circular RAM buffer.
6. When MQTT connectivity is available, the ESP32 publishes the buffered reading.
7. HiveMQ receives the published message and distributes it to subscribed clients.
8. The web dashboard receives the message through MQTT over WebSocket.
9. JavaScript processes the JSON payload and updates the displayed sensor value and chart.
10. If the network connection is interrupted, new readings continue to be collected and stored.
11. After reconnection, buffered readings are published automatically.

## 7. MQTT Configuration

The project uses the HiveMQ public MQTT broker.

| Parameter | Configuration |
|---|---|
| Broker | broker.hivemq.com |
| Device MQTT Port | 1883 |
| Dashboard WebSocket Port | 8884 |
| Device Protocol | MQTT |
| Dashboard Protocol | MQTT over WebSocket |
| Topic | `iot-level3/vishnu/light` |
| Payload Format | JSON |

### Example MQTT Payload

```json
{
  "sequence": 7,
  "light": 3547
}
```

**Payload description:**

- `sequence`: Unique sequence number assigned to the reading.
- `light`: Raw ADC value measured by the ESP32.

The ESP32 and dashboard must subscribe and publish using the same MQTT topic.

For the final public repository, use a unique topic to reduce interference from other users of the public broker.

## 8. Web Dashboard

The dashboard provides a visual interface for monitoring the ESP32 sensor.

### Dashboard Features

**Live Sensor Monitoring**

Displays the latest light intensity reading received from the ESP32.

**MQTT Connection Status**

Indicates whether the browser dashboard is connected to the MQTT broker.

**Device Status**

Displays whether the device has transmitted a reading within the configured timeout period.

**Real-Time Chart**

Uses Chart.js to visualize incoming sensor readings over time. The dashboard retains the latest 20 readings.

### Dashboard Technologies

- HTML for page structure.
- CSS for responsive dark-theme styling.
- JavaScript for data processing.
- MQTT.js for broker communication.
- Chart.js for data visualization.

## 9. Reliability and Offline Data Handling

Network reliability is an important part of this project.

The ESP32 implements a circular buffer to temporarily store readings during network interruptions.

### Offline Buffering

- Buffer capacity: 20 readings.
- Sensor sampling interval: 2 seconds.
- Each reading contains a sequence number and sensor value.
- New readings are stored while the network is unavailable.
- When the buffer becomes full, the oldest reading is discarded.
- Once connectivity returns, buffered readings are published in order.

### Automatic Reconnection

The firmware periodically checks Wi-Fi and MQTT connectivity.

When connectivity is lost:

1. The system continues collecting sensor readings.
2. Readings are stored in the RAM buffer.
3. Wi-Fi reconnection is attempted.
4. MQTT reconnection is attempted after Wi-Fi becomes available.
5. Buffered readings are sent to the broker.

**Reliability limitation:** The buffer is stored in RAM. Data can be lost if the ESP32 resets or loses power before the buffer is transmitted. Persistent storage is a possible future improvement.

## 10. Power Considerations

The current implementation is a simulated prototype using Wokwi.

For a physical ESP32 implementation:

- The ESP32 can be powered through a regulated USB 5V supply.
- The board's onboard voltage regulator supplies the 3.3V circuitry.
- The LDR module operates from the 3.3V supply.
- The LED uses a 220Ω series resistor to limit current.
- Wi-Fi and MQTT communication increase power consumption.
- Power consumption should be measured on physical hardware before designing a battery-powered version.

### Future Power Improvements

- ESP32 deep-sleep operation.
- Sensor sampling at configurable intervals.
- Wi-Fi power management.
- Battery voltage monitoring.
- Low-power operating modes.

No physical battery-life or current-consumption measurements have been performed in this simulation.

## 11. Security and Credential Management

The prototype uses the public HiveMQ broker for demonstration.

The public broker does not require a username or password. Therefore, the current demonstration does not need private MQTT credentials in the firmware.

For future deployments:

- Keep private Wi-Fi and MQTT credentials in a local configuration file.
- Exclude the actual configuration file from GitHub.
- Commit only a configuration template.
- Use authenticated MQTT connections and TLS for private deployments.
- Avoid exposing private credentials in browser-side JavaScript.
- Use a secure backend or authenticated service if private broker credentials are required by the dashboard.

### Configuration File Structure

```text
firmware/
├── main.cpp
├── config.example.h
└── config.h          # Local only; never commit
```

The actual configuration file must be excluded through `.gitignore`.

## 12. Testing and Results

The project was tested using Wokwi and the HiveMQ WebSocket client.

### Test Case 1: Wi-Fi Connectivity

**Expected:** ESP32 successfully connects to the Wokwi wireless network.

**Observed:** Wi-Fi connection established successfully.

### Test Case 2: MQTT Communication

**Expected:** Sensor readings are transmitted to HiveMQ.

**Observed:** MQTT connection established and sensor readings published successfully.

### Test Case 3: Dashboard Communication

**Expected:** Dashboard receives sensor data and updates the interface.

**Observed:** Live sensor values and chart updates verified in the browser.

### Test Case 4: Network Disconnection

**Expected:** ESP32 continues collecting readings when network connectivity is unavailable.

**Observed:** Sensor readings were stored in the RAM buffer during offline simulation.

### Test Case 5: Network Restoration

**Expected:** ESP32 reconnects and publishes previously stored readings.

**Observed:** Four buffered messages were successfully received through the HiveMQ WebSocket client after reconnection.

### Test Results Summary

| Test | Result |
|---|---|
| ESP32 sensor monitoring | Successful |
| Wi-Fi connection | Successful |
| MQTT communication | Successful |
| Browser dashboard connection | Successful |
| Real-time graph updates | Successful |
| Offline data buffering | Successful |
| Automatic reconnection | Successful |
| Buffered message delivery | Successful |

## 13. Repository Structure

```text
ESP32-IoT-Capstone/
│
├── firmware/
│   ├── main.cpp
│   ├── config.example.h
│   └── README.md
│
├── dashboard/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── docs/
│   ├── system-architecture.png
│   ├── circuit-diagram.png
│   ├── dashboard-screenshot.png
│   ├── mqtt-evidence.png
│   └── offline-buffer-test.png
│
├── wokwi/
│   └── diagram.json
│
├── .gitignore
├── README.md
└── LICENSE
```

## 14. How to Run the Project

### Step 1: Open the ESP32 Simulation

Open the Wokwi project and start the ESP32 simulation.

Ensure that the firmware is configured with the correct Wi-Fi and MQTT settings.

### Step 2: Start the Dashboard

Download or clone this repository.

```bash
git clone https://github.com/vishnuram1572006-dotcom/ESP32-IoT-Capstone.git
```

Navigate to the dashboard directory.

```bash
cd ESP32-IoT-Capstone/dashboard
```

Start a local development server using Python.

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

### Step 3: Verify Communication

- Start the Wokwi simulation.
- Wait for the ESP32 to connect to HiveMQ.
- Confirm that the dashboard displays MQTT Connected.
- Confirm that sensor readings appear.
- Verify that the graph updates.
- Test offline buffering using the pushbutton.

The dashboard and ESP32 must use the same MQTT broker and topic.

## 15. Limitations

- The prototype currently runs in Wokwi rather than on physical hardware.
- Offline readings are stored in volatile RAM.
- The public MQTT broker does not provide private communication or guaranteed message delivery.
- Physical power consumption has not been measured.
- MQTT authentication and TLS for the device connection are not implemented in the current demonstration.

## 16. Future Improvements

- Deploy the system on physical ESP32 hardware.
- Add permanent offline storage using LittleFS or another non-volatile memory solution.
- Implement authenticated MQTT communication over TLS.
- Add historical data storage using a database.
- Introduce device identification and multiple sensor nodes.
- Add battery monitoring and low-power operation.
- Deploy the dashboard using a public hosting platform.
- Add configurable alerts for abnormal sensor readings.

## 17. Conclusion

This project demonstrates an end-to-end IoT monitoring solution that integrates embedded hardware, wireless communication, MQTT messaging and a real-time web dashboard.

It demonstrates how sensor data can be collected, transmitted, visualized and temporarily stored during network interruptions.

The project highlights practical embedded systems concepts, communication reliability, data handling, power considerations and web-based monitoring.

## Author

**Vishnuram**

GitHub: https://github.com/vishnuram1572006-dotcom

**Project Repository:**  
https://github.com/vishnuram1572006-dotcom/ESP32-IoT-Capstone

---

*Built with ESP32, Arduino C++, MQTT, HiveMQ, HTML, CSS, JavaScript, MQTT.js, Chart.js and Wokwi.*
