# Fix Windows Firewall for Port 7000

## Problem
The server is running but Windows Firewall is blocking network access to port 7000.

## Solution: Add Firewall Rule

### Method 1: Using PowerShell (Run as Administrator)

1. **Right-click PowerShell** and select **"Run as Administrator"**

2. **Run this command:**
   ```powershell
   New-NetFirewallRule -DisplayName "Next.js Dev Server Port 7000" -Direction Inbound -LocalPort 7000 -Protocol TCP -Action Allow
   ```

### Method 2: Using Windows Firewall GUI

1. Press `Win + R`, type `wf.msc` and press Enter
2. Click **"Inbound Rules"** in the left panel
3. Click **"New Rule..."** in the right panel
4. Select **"Port"** → Click **Next**
5. Select **"TCP"** and enter port **7000** → Click **Next**
6. Select **"Allow the connection"** → Click **Next**
7. Check all three profiles (Domain, Private, Public) → Click **Next**
8. Name it: **"Next.js Dev Server Port 7000"** → Click **Finish**

### Method 3: Quick Command (Run as Administrator)

```powershell
netsh advfirewall firewall add rule name="Next.js Port 7000" dir=in action=allow protocol=TCP localport=7000
```

## Verify It Works

After adding the rule, try accessing:
- **Local**: http://localhost:7000
- **Network**: http://192.168.0.106:7000

## Note

The server must be restarted after adding the firewall rule if it was already running.
