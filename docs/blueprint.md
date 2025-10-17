# **App Name**: VPN Commander

## Core Features:

- Profile CRUD: Create, read, update, and delete VPN profiles (name, type, host/port, credentials, interface, extra args), with data stored in Firestore.
- Connect/Disconnect: UI buttons trigger Firebase Cloud Functions to manage VPN connections on a backend worker.
- Real-time Logs: Capture stdout/stderr from VPN processes; stream logs to the UI via Firestore updates.
- Connection Status: Display connection status (Connected/Disconnected, profile, IP, traffic, duration, recent logs).
- Status Polling: Regularly poll the backend for connection metrics (/sys/class/net/<iface>, ip addr) via Cloud Function.
- UI Interactions: Implement keyboard navigation in profile list, forms for editing, confirmation dialogs, and toast notifications for state changes.
- Authentication: Secure the app with Firebase Authentication, requiring login to manage VPN actions.
- Log History: Log history saved per connection with timestamps. The tool decides which old log entries to delete.

## Style Guidelines:

- Primary color: Deep Indigo (#6666AA), evoking a sense of trust and security.
- Background color: Light gray (#EEEEEE), providing a clean and neutral backdrop.
- Accent color: Teal (#4DB6AC), offering a contrasting highlight for interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a clean, modern interface.
- Code font: 'Source Code Pro' for log snippets.
- Two-column layout with a navigable profile list on the left and a dynamic status/log display on the right.
- Use consistent and clear icons to represent VPN connection states and actions.
- Subtle transition animations to reflect connection state changes (e.g., connecting, disconnecting).