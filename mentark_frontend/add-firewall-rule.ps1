# Add Windows Firewall Rule for Next.js Port 7000
# Run this script as Administrator

Write-Host "Adding Windows Firewall rule for port 7000..." -ForegroundColor Cyan

try {
    # Check if rule already exists
    $existingRule = Get-NetFirewallRule -DisplayName "Next.js Dev Server Port 7000" -ErrorAction SilentlyContinue
    
    if ($existingRule) {
        Write-Host "Firewall rule already exists. Updating..." -ForegroundColor Yellow
        Remove-NetFirewallRule -DisplayName "Next.js Dev Server Port 7000" -ErrorAction SilentlyContinue
    }
    
    # Add new firewall rule
    New-NetFirewallRule -DisplayName "Next.js Dev Server Port 7000" `
        -Direction Inbound `
        -LocalPort 7000 `
        -Protocol TCP `
        -Action Allow `
        -Description "Allow Next.js development server on port 7000"
    
    Write-Host "✅ Firewall rule added successfully!" -ForegroundColor Green
    Write-Host "You can now access the server at http://192.168.0.106:7000" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
    Write-Host "Make sure you're running PowerShell as Administrator" -ForegroundColor Yellow
    Write-Host "Right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
}
