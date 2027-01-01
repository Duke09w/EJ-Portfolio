# Host EJ Portfolio on a Windows PC

## Check the PC

Open [the host check](scripts/check-host.ps1) and paste its contents into Windows PowerShell. It only reads system information. Check Windows edition and available memory and disk before allocating resources. An active hypervisor can mask CPU virtualization flags.

On Windows Pro, Enterprise or Education with Hyper-V enabled, create a Generation 2 VM in Hyper-V Manager. Use the Default Switch (NAT), a dynamically expanding 50 GB disk, 2 virtual CPUs and 4 GB RAM if the host has room. Select Microsoft UEFI Certificate Authority for Secure Boot. Install [Ubuntu Server 24.04 LTS](https://ubuntu.com/download/server) from a verified ISO. On Windows Home use VMware Workstation with NAT instead. Disable shared folders, clipboard and drive sharing. NAT still permits outbound LAN connections. Restrict access to sensitive LAN devices separately if needed.

Set Hyper-V Automatic Start Action to always start after 60 seconds and Automatic Stop Action to shut down the guest. Keep the PC awake on AC power. Test a host reboot before relying on it.

## Prepare Ubuntu from the VM console

On a fresh VM run

```sh
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl ufw unattended-upgrades openssh-server
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow in on tailscale0 to any port 22 proto tcp
sudo ufw enable
sudo dpkg-reconfigure -plow unattended-upgrades
```

Install [Tailscale for Ubuntu](https://tailscale.com/download/linux/ubuntu-2404), run `sudo tailscale up` and authenticate locally. Restrict tailnet access to your admin devices. Install Tailscale on your PC and verify key-based SSH to the VM's `tailscale ip -4` address. Keep the console available during setup.

Install [Docker Engine and the Compose plugin](https://docs.docker.com/engine/install/ubuntu/) from Docker's apt repository. Use Engine 28 or newer for loopback isolation.

```sh
sudo systemctl enable --now docker
git clone https://github.com/Duke09w/EJ-Portfolio.git
cd EJ-Portfolio
cp .env.example .env
nano .env
```

Set SITE_URL to your actual HTTPS origin without a trailing slash. Keep tokens outside the checkout.

```sh
sudo docker compose up -d --build --wait portfolio
sudo docker compose port portfolio 3000
curl -fsS http://127.0.0.1:3000/sitemap.xml
```

Expect 127.0.0.1:3000 and your public URLs in the sitemap. If the port is occupied, set PORTFOLIO_PORT in .env and adjust the tunnel origin and checks accordingly.

## Publish through Cloudflare

Use a domain managed by Cloudflare. [Create a remotely managed tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) and follow the Linux connector instructions directly on Ubuntu, outside Docker. Install the connector as a service. Treat the token as a password and keep it out of chat, Git and screenshots.

Create one published application route for your chosen hostname to HTTP at 127.0.0.1:3000. Leave SSH and monitoring private. No router changes or Caddy are needed. Check `sudo systemctl is-active cloudflared` and test the HTTPS homepage and /contact from cellular data after a reboot.

## Maintenance

For optional local monitoring run `sudo docker compose --profile monitoring up -d uptime`. From Windows run `ssh -L 3001:127.0.0.1:3001 user@vm-tailnet-ip` with your SSH details. Open http://127.0.0.1:3001 on Windows, create the admin account and monitor your public HTTPS URL. Use an external monitor to detect host outages.

Back up .env and the stopped monitoring volume to encrypted storage off the VM. Keep source changes in Git. To update, record the current commit with `git rev-parse HEAD`, run `git pull --ff-only` and repeat the Compose build and checks. To roll back, check out the recorded commit and rebuild.
