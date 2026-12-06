# AdminPanelVG

Desktop administration interface for VibeGram, built with Electron.

## Run on Windows

1. Install Node.js (LTS).
2. Open this repository folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.

## Current status

The first version is a **local demo UI**. It includes account search, an owner profile, internal VibeGram ID assignment and revocation, and a session activity log. Demo changes are kept in memory and reset when the app closes.

Virtual IDs use the `VG-XXXXXX` format. They are internal VibeGram identifiers, not phone numbers, SMS inboxes, or authentication codes.

## Production integration

Real account management must be connected to the VibeGram backend through an authenticated, server-side admin API. The server must verify owner/admin permissions for every operation and record an audit log. Never expose login verification codes or private authentication secrets in this panel.